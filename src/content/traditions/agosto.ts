import { type MonthTraditions, cascudo, diretorio, ritual } from './fontes'
import { guerangerPentecostes4, martirologio } from './fontes-ago-nov'

export const AGOSTO: MonthTraditions = {
  celebracoes: {
    transfiguracao: [
      {
        texto:
          'Na Idade Média, a Transfiguração era celebrada no dia de São Sisto, 6 de agosto, junto com a bênção da uva nova. Sicardo de Cremona, morto em 1215, explica que, como a Transfiguração mostra o estado dos fiéis depois da ressurreição, nesse dia se consagrava o Sangue do Senhor com vinho novo, se fosse possível; se não, espremiam-se alguns cachos maduros sobre o cálice, ou benziam-se uvas e distribuíam-se ao povo.',
        fonte: guerangerPentecostes4('301'),
      },
      {
        texto:
          'O Ritual Romano conserva uma bênção das uvas: o sacerdote agradece a Deus pelos frutos novos da vinha, que Ele fez amadurecer com o orvalho do céu, a abundância das chuvas e a serenidade do tempo, e depois os asperge com água benta.',
        fonte: ritual('Benedictio uvarum', '478'),
      },
    ],
    'sao-lourenco': [
      {
        texto:
          'O Martirológio Romano lembra que o arquidiácono Lourenço, na perseguição de Valeriano, depois da prisão, dos açoites e das lâminas em brasa, completou o martírio queimado lentamente sobre uma grelha de ferro, e foi sepultado no cemitério de Ciríaca, no campo Verano, em Roma.',
        fonte: martirologio('10 de agosto', '238-239'),
      },
      {
        texto:
          'Para o povo, São Lourenço é o guardião dos ventos. Nas horas de calmaria, diz-se no sertão, três vezes e em voz alta: "São Lourenço! Solte o vento!". A tradição, vinda da Espanha e de Portugal, também lhe atribui poder sobre a chuva e o sol.',
        fonte: cascudo('Lourenço', '443'),
      },
    ],
    assuncao: [
      {
        texto:
          'O Ritual Romano traz a bênção das ervas na festa da Assunção. Antes da Missa, o sacerdote, voltado para o povo que segura ervas e frutos, reza o salmo 64 e pede que, pelos méritos da Virgem Maria elevada ao céu, eles sirvam de remédio a homens e animais contra doenças, pestes e venenos, onde quer que sejam guardados ou levados.',
        fonte: ritual('Benedictio herbarum in Festo Assumptionis B. Mariae V.', '440-443'),
      },
      {
        texto:
          'A Assunção está tão enraizada na piedade popular que em muitos lugares é chamada simplesmente o dia de Nossa Senhora. A bênção das ervas, acolhida no Ritual Romano, ligou-se a Maria pelas imagens bíblicas aplicadas a ela, como a videira, o cipreste e o lírio, e sobretudo pelo rebento que brota do tronco de Jessé (Is 11,1), cujo fruto bendito é Jesus.',
        fonte: diretorio('181'),
      },
      {
        texto:
          'Na bênção das ervas medicinais e dos frutos, dada desde tempos imemoriais em certos lugares no dia da Assunção, reza-se uma oração que vê em Maria a vara de Jessé, elevada hoje ao céu, e pede que esses frutos da terra nos ajudem a passar da saúde temporal à salvação eterna.',
        fonte: guerangerPentecostes4('507-508'),
      },
    ],
    'sao-roque': [
      {
        texto:
          'São Roque é invocado nas epidemias e aparece sempre com um cão nas imagens; por isso o povo também o tem por protetor dos cães. No Nordeste recebe promessas curiosas, como o "jantar aos cachorros", servido no terreiro em pagamento de uma graça. Os sertanejos, como os portugueses antigos, chamavam-no "senhor São Roque", e seus devotos usavam uma fita roxa no dia 16 de agosto.',
        fonte: cascudo('Roque', '682'),
      },
      {
        texto:
          'Conta a tradição que Roque, nascido em Montpellier, foi à Itália assolada pela peste, sepultava os mortos e curava os doentes com o sinal da cruz. Atingido pelo mal, escondeu-se para sofrer sozinho, e um cão lhe levava o alimento. Curado, voltou à sua cidade, foi preso como espião e morreu no cárcere cinco anos depois.',
        fonte: guerangerPentecostes4('455-456'),
        lenda: true,
      },
    ],
  },
  dias: {},
}
