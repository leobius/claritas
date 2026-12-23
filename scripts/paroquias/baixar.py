"""Baixa do Overture Maps os lugares de culto do Brasil. Uso: python baixar.py <versao> <saida.parquet>"""
import re
import sys

import duckdb

WORDS = ["par_quia", "catedral", "bas_lica", "santu_rio"]


def main(release: str, target: str) -> None:
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}\.\d+", release):
        raise SystemExit("Versão inválida. Exemplo: 2026-12-16.0")
    source = f"read_parquet('s3://overturemaps-us-west-2/release/{release}/theme=places/type=place/*')"
    by_name = " OR ".join(f"names.primary ILIKE '%{word}%'" for word in WORDS)
    db = duckdb.connect()
    db.execute("INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2'; SET threads=8; SET memory_limit='3GB'")
    db.execute(
        f"""COPY (
          SELECT id, names.primary AS nome, confidence, phones, websites, emails, socials, addresses[1] AS ende, operating_status,
                 taxonomy.primary AS tipo, bbox.xmin AS lon, bbox.ymin AS lat
          FROM {source}
          WHERE bbox.xmin BETWEEN -74.1 AND -28.8 AND bbox.ymin BETWEEN -33.9 AND 5.4 AND addresses[1].country = 'BR'
            AND (basic_category ILIKE '%worship%' OR taxonomy.primary ILIKE '%worship%' OR {by_name})
        ) TO '{target}' (FORMAT parquet)"""
    )


if __name__ == "__main__":
    main(*sys.argv[1:3])
