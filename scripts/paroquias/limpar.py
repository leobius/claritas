"""Escolhe só as Igrejas católicas romanas, e na dúvida deixa de fora. Escreve a lista do app. Uso: python limpar.py <entrada.parquet> <saida.json>"""
import json
import math
import re
import sys
import unicodedata
from collections import Counter, defaultdict

import duckdb

ROMAN = "roman_catholic_place_of_worship"
MIN_CONFIDENCE = 0.4
SAME_PLACE_KM = 0.4
NAME_MAX = 60
STATES = {
    "acre": "AC", "alagoas": "AL", "amapa": "AP", "amazonas": "AM", "bahia": "BA", "ceara": "CE", "distrito federal": "DF",
    "espirito santo": "ES", "goias": "GO", "maranhao": "MA", "mato grosso": "MT", "mato grosso do sul": "MS", "minas gerais": "MG",
    "para": "PA", "paraiba": "PB", "parana": "PR", "pernambuco": "PE", "piaui": "PI", "rio de janeiro": "RJ",
    "rio grande do norte": "RN", "rio grande do sul": "RS", "rondonia": "RO", "roraima": "RR", "santa catarina": "SC",
    "sao paulo": "SP", "sergipe": "SE", "tocantins": "TO",
}
CODES = set(STATES.values())

PLACE = re.compile(r"\b(paroquia|igreja|capela|catedral|basilica|santuario|matriz|comunidade|mosteiro|convento|abadia|ermida|quase paroquia|area pastoral)\b")
STRONG = re.compile(r"\b(paroquia|igreja matriz|matriz|igreja catolica)\b")
DEVOTION = r"(?:nossa senhora|n s|nsa|n sra|sra|sao|santos?|santas?|s|sta|sto|sant ana|santana|santissim[oa]|sagrad[oa]s?|imaculad[oa]|imaculado|divino|senhor do|senhor bom|bom jesus|cristo rei|menino jesus|matriz|arquidiocesan[oa]|diocesan[oa]|metropolitan[oa])"
SEAT_OF_A_TOWN = re.compile(r"\b(paroquia|catedral|basilica) (de|da|do) ")
HOLY = re.compile(rf"\b{DEVOTION}\b")
DEDICATED = re.compile(rf"\b(?:igreja|capela|santuario|catedral|basilica|convento|mosteiro|abadia|ermida)(?: (?:de|do|da|dos|das|a|e|arquidiocesano|diocesano|velha|nova|antiga|historica))* {DEVOTION}\b")
CATHOLIC_NAME = re.compile(
    r"\b(catolic[oa]|mae rainha|rainha da paz|mae admiravel|schoenstatt|mae (de deus|da igreja|dos|das|do)|maria|jesus|menino deus|cristo rei|cristo operario|corpus christi|corpo de deus|sagrados coracoes|coracao|rosario|carmo|perpetuo socorro|medalha milagrosa|boa morte|boa viagem"
    r"|aparecida|fatima|lourdes|guadalupe|madre|irma dulce|nha chica|dom bosco|joao paulo|pio x|pio xii|frei|padre|pe|beat[oa]|martires|santas missoes|eucaristi[ac][oa]?|sacramento|via sacra|calvario|monsenhor|dom|espirito santo|trindade|sagrada familia|divina misericordia|nosso senhor|virgem|nazare|rosa mistica|cristo ressuscitado|bonfim|paulo vi|aflitos|(santuario|capela)( arquidiocesano)? cristo redentor|remedios|dores|gloria|penha|conceicao)\b"
)
OTHER_LINK = re.compile(r"luteran|ieclb|ielb|anglican|ieab|evangelic|pentecosta|assembleia|igrejabatista|convencaobatista|primeirabatista|quadrangular|metodista|presbiter|adventis|ortodox|gospel|icab(?![a-z])|catolicabrasileira", re.I)
OTHER_FAITH = re.compile(
    r"\b(evangelic[oa]|luteran[oa]|ieclb|ielb|anglican[oa]|episcopal|ortodox[oa]|presbiterian[oa]|metodista|pentecostal|quadrangular|ieq|ipda|assembleia de deus|igreja batista|batista (da|do|de|em|nacional|renovada|independente)"
    r"|congregacao crista|adventista|universal do reino|mundial do poder|renascer|avivamento|igreja (de |da )?adoracao|wesleyan[oa]|nazareno|testemunhas|maranata|casa de oracao|umbanda|candomble|quimbanda|orixas?|pelintra|exu|ogum|oxum|iemanja|caboclo|terreiro|espirita|budista"
    r"|igreja de cristo|evangelho|gnostic[oa]|brasileira|icab|veter[oa]|velh[oa] catolic[oa]|carismatica independente|catolica (apostolica )?(nacional|independente|livre|renovada|carismatica|missionaria|ecumenica|antiga|conservadora)|inclusiva|fsspx|fraternidade sacerdotal|sedevacantista|resistencia|liberal|reformada|protestante|bola de neve|sara nossa terra|videira|lagoinha|apostolica (da|do|de|jesus|cristo)"
    r"|biblic[oa]|templo|missionari[oa]|visao|igreja crista|igreja apostolica|igreja de deus|igreja da? alianca|santa missao|igreja (das )?santas missoes|sagradas missoes|evangelismo|santo reino|igreja santa fe|reino dos ceus?|casa da bencao|familia viva|poder|promessa|ebenezer|castelo forte|lutero|luther|das nacoes|iecb|cenb|iarc|assemble ia|evange lica|paroquia apostolo|sinodo|palmariana|maronita ortodoxa|deus e amor|vida nova|restauracao|ministerio|pastor|missao mundial|profetic[oa])\b"
)
BAPTIST_SAINT = re.compile(r"\bjoao batista\b")
STREET_FIRST = re.compile(r"^(setor|ordem|irmandade|praca|rua|bairro|avenida)\b")
MOVEMENT = re.compile(r"\bcomunidade catolica\b")
NOT_A_CHURCH = re.compile(
    r"\b(grupo|terco|tercos|pastoral (da|do|de)|acolitos|coroinhas|ssvp|vicentin[oa]s?|seminario|curia|radio|pascom|festa|salao|secretaria|casa paroquial|centro paroquial|cemiterio|livraria|loja|escola|colegio|creche|ejc|ecc|jovens|juventude|catequese|coral"
    r"|mortuari[oa]|velorio|velorios|funeraria|clinica|hospital|conselho|apostolado|legiao|encontro|bazar|quermesse|estacionamento|restaurante|pousada|hotel|museu|biblioteca|obras sociais|associacao|noivas|buffet|eventos|canto|missa ao vivo|web|tv|amigos|devotos|barraca|pracinha|quartos|proximo|visita|ecumenic[oa]|cartorio|comunidade de alianca|nova alianca|crisma|republica|casamentos|largo da|largo do|domus|rcc|renovacao carismatica|centro de evangelizacao|centro pastoral|capelania)\b"
)
PUBLIC_DESK = re.compile(r"\b(paroquia|santuario|catedral|basilica|matriz)\b")
OFFICIAL = re.compile(r"[\s#/|-]*\boficial\s*$", re.I)
PREFIX = re.compile(r"^(mitra\b.*?[-–]\s*)", re.I)
SMALL = {"da", "de", "do", "das", "dos", "e", "em", "na", "no", "a", "o"}


def plain(text: str) -> str:
    base = unicodedata.normalize("NFD", text)
    letters = "".join(ch for ch in base if unicodedata.category(ch) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", " ", letters).strip()


def is_catholic(name: str, kind: str | None, links: list[str]) -> bool:
    key = plain(name)
    without_saint = BAPTIST_SAINT.sub("joao", key)
    if OTHER_FAITH.search(without_saint) or NOT_A_CHURCH.search(key) or STREET_FIRST.search(key) or any(OTHER_LINK.search(link) for link in links):
        return False
    named = bool(HOLY.search(key) or CATHOLIC_NAME.search(key))
    if MOVEMENT.search(key) and not HOLY.search(MOVEMENT.sub("", key)):
        return False
    if kind == ROMAN:
        return bool(PLACE.search(key)) and (named or bool(SEAT_OF_A_TOWN.search(key)))
    if kind in ("christian_place_of_worship", "religious_organization", "place_of_worship"):
        return bool(STRONG.search(key) and named) or bool(DEDICATED.search(key))
    return False


def accent_map(names: list[str]) -> dict[str, str]:
    seen: dict[str, Counter] = defaultdict(Counter)
    for name in names:
        for word in re.findall(r"[^\W\d_]+", name.lower()):
            seen[plain(word)][word] += 1
    fixes = {}
    for key, forms in seen.items():
        accented = [(count, form) for form, count in forms.items() if form != key]
        if accented and max(accented)[0] >= 5 and max(accented)[0] > forms[key]:
            fixes[key] = max(accented)[1]
    return fixes


def tidy(name: str, fixes: dict[str, str]) -> str:
    text = OFFICIAL.sub("", PREFIX.sub("", name).replace("_", " "))
    text = re.sub(r"\s+", " ", text).strip(" .,-–|")

    def fix(match: re.Match) -> str:
        word = match.group(0)
        low = fixes.get(word.lower(), word.lower())
        if low in SMALL and match.start() > 0:
            return low
        if word.isupper() and len(word) <= 3 and low not in SMALL and plain(low) not in {"sao", "rei", "ana", "ceu", "paz", "luz", "pio", "mae", "pai", "bom", "sta", "sto"}:
            return word
        return low[:1].upper() + low[1:]

    return re.sub(r"[^\W\d_]+", fix, text)


def core(name: str) -> str:
    return re.sub(r"\b(paroquia|igreja|matriz|catolica|apostolica|romana|capela|comunidade|santuario|catedral|basilica|da|de|do|das|dos|e|nossa senhora|nsa sra|n sra|n s)\b", " ", plain(name)).split().__str__()


def distance_km(a: dict, b: dict) -> float:
    x = math.radians(b["lon"] - a["lon"]) * math.cos(math.radians((a["lat"] + b["lat"]) / 2))
    return 6371 * math.hypot(x, math.radians(b["lat"] - a["lat"]))


def cells(place: dict) -> list[tuple[int, int]]:
    row, col = int(place["lat"] * 50), int(place["lon"] * 50)
    return [(row + i, col + j) for i in (-1, 0, 1) for j in (-1, 0, 1)]


def without_repeats(places: list[dict]) -> list[dict]:
    kept: list[dict] = []
    grid: dict[tuple[int, int], list[dict]] = defaultdict(list)
    ranked = sorted(places, key=lambda p: (bool(p["rua"]), "aroquia" in plain(p["nome"]), p["conf"], bool(p["fone"])), reverse=True)
    for place in ranked:
        near = [other for cell in cells(place) for other in grid[cell] if distance_km(place, other) < SAME_PLACE_KM]
        if any(core(other["nome"]) == core(place["nome"]) for other in near):
            continue
        kept.append(place)
        grid[cells(place)[4]].append(place)
    return kept


def state_of(region: str | None) -> str | None:
    code = (region or "").removeprefix("BR-").strip()
    return code if code in CODES else STATES.get(plain(code))


def short(name: str) -> str:
    return name if len(name) <= NAME_MAX else name[:NAME_MAX].rsplit(" ", 1)[0].rstrip(" ,-–")


def phone_of(phones: list[str] | None, name: str) -> str:
    digits = re.sub(r"\D", "", (phones or [""])[0])
    local = digits[2:] if digits.startswith("55") and len(digits) in (12, 13) else digits
    if len(local) == 11 and not PUBLIC_DESK.search(plain(name)):
        return ""
    return local if len(local) in (10, 11) else ""


def read(source: str) -> list[dict]:
    rows = duckdb.connect().execute("SELECT id, nome, confidence, phones, ende, operating_status, tipo, lon, lat, list_concat(list_concat(coalesce(websites, []), coalesce(emails, [])), coalesce(socials, [])) FROM read_parquet(?)", [source]).fetchall()
    chosen = [row for row in rows if row[1] and row[2] >= MIN_CONFIDENCE and row[5] not in ("permanently_closed",) and is_catholic(row[1], row[6], row[9])]
    fixes = accent_map([row[1] for row in chosen])
    city_fixes = accent_map([row[4]["locality"] or "" for row in rows if row[4]])
    return [
        {
            "id": row[0].replace("-", "")[:10], "nome": short(tidy(row[1], fixes)), "conf": row[2], "fone": phone_of(row[3], row[1]),
            "rua": re.sub(r"\s+", " ", row[4]["freeform"] or "").strip(" ,-")[:90], "cidade": tidy(row[4]["locality"] or "", city_fixes),
            "uf": state_of(row[4]["region"]), "lon": row[7], "lat": row[8],
        }
        for row in chosen
    ]


def fill_gaps(places: list[dict]) -> list[dict]:
    known = [p for p in places if p["uf"] and p["cidade"]]
    grid: dict[tuple[int, int], list[dict]] = defaultdict(list)
    for place in known:
        grid[(round(place["lat"] * 2), round(place["lon"] * 2))].append(place)
    done = []
    for place in places:
        if place["uf"] and place["cidade"]:
            done.append(place)
            continue
        row, col = round(place["lat"] * 2), round(place["lon"] * 2)
        near = [p for i in (-1, 0, 1) for j in (-1, 0, 1) for p in grid[(row + i, col + j)]]
        if near:
            nearest = min(near, key=lambda p: distance_km(place, p))
            done.append({**place, "uf": place["uf"] or nearest["uf"], "cidade": place["cidade"] or nearest["cidade"]})
    return done


def main(source: str, target: str) -> None:
    places = without_repeats(fill_gaps(read(source)))
    towns = sorted({(p["uf"], p["cidade"]) for p in places})
    index = {town: i for i, town in enumerate(towns)}
    ordered = sorted(places, key=lambda p: (index[(p["uf"], p["cidade"])], plain(p["nome"]), p["id"]))
    if len({p["id"] for p in ordered}) != len(ordered):
        raise SystemExit("Há códigos repetidos")
    data = {
        "cidades": [[city, state] for state, city in towns],
        "igrejas": [[p["id"], p["nome"], index[(p["uf"], p["cidade"])], p["rua"], round(p["lat"], 5), round(p["lon"], 5), p["fone"]] for p in ordered],
    }
    with open(target, "w", encoding="utf-8") as file:
        json.dump(data, file, ensure_ascii=False, separators=(",", ":"))
    print(len(ordered), "Igrejas em", len(towns), "cidades")


if __name__ == "__main__":
    main(*sys.argv[1:3])
