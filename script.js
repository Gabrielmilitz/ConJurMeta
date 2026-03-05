const estados = [

{uf:"AC",status:true,link:"https://integrar.ac.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"AL",status:true,link:"https://www.facilita.al.gov.br/certidao-online/inteiro-teor?tipo_evento=cs&evento[]=655"},
{uf:"AM",status:false,msg:"Sem contrato"},
{uf:"AP",status:true,link:"https://portalservicos.jucap.ap.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"BA",status:true,link:"https://regin.juceb.ba.gov.br/RequerimentoUniversal/NovaCertidaoUnificadaAux.aspx"},
{uf:"CE",status:true,link:"https://portalservicos.jucec.ce.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"RJ",status:false,msg:"Consulta paga"},
{uf:"DF",status:true,link:"https://portalservicos.jucis.df.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"ES",status:true,link:"https://www.simplifica.es.gov.br/s/consultar-empresa"},
{uf:"GO",status:true,link:"https://www.portaldoempreendedorgoiano.go.gov.br/certidao-online/inteiro-teor?evento%5B0%5D=655&tipo_evento=cs"},
{uf:"MA",status:false,msg:"Consulta paga / Site fora do ar"},
{uf:"MG",status:true,link:"https://portalservicos.jucemg.mg.gov.br/certidaoweb/pesquisaEmpresas.seam"},
{uf:"MS",status:true,link:"https://portalservicos.jucems.ms.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"MT",status:true,link:"https://portalservicos.jucemat.mt.gov.br/certidaoweb/pesquisaEmpresas.seam?tipoCertidao=inteiro_teor"},
{uf:"PA",status:true,link:"https://regin.jucepa.pa.gov.br/requerimentoUniversal/NovaCertidaoUnificadaAux.aspx"},
{uf:"PB",status:true,link:"https://www.redesim.pb.gov.br/certidao-online/inteiro-teor?evento%5B0%5D=655&tipo_evento=cs"},
{uf:"PE",status:true,link:"https://redesim.jucepe.pe.gov.br/requerimentouniversal/NovaCertidaoUnificadaAux.aspx"},
{uf:"PI",status:false,msg:"Sem contrato"},
{uf:"PR",status:true,link:"https://www.empresafacil.pr.gov.br/certidao-online/inteiro-teor?evento%5B0%5D=655&tipo_evento=cs"},
{uf:"RN",status:true,link:"https://www.redesim.rn.gov.br/certidao-online/inteiro-teor?evento%5B0%5D=655&tipo_evento=cs"},
{uf:"RO",status:true,link:"https://www.empresafacil.ro.gov.br/certidao-online/inteiro-teor?tipo_evento=cs&evento%5B%5D=655"},
{uf:"RR",status:false,msg:"Sem contrato"},
{uf:"RS",status:true,link:"https://portalservicos.jucisrs.rs.gov.br/certidaoweb/pesquisaEmpresas.seam"},
{uf:"SC",status:true,link:"https://regin.jucesc.sc.gov.br/requerimentoUniversal/NovaCertidaoUnificadaAux.aspx"},
{uf:"SE",status:false,msg:"Sem contrato"},
{uf:"SP",status:true,link:"https://www.jucesponline.sp.gov.br/Pesquisa.aspx?IDProduto=2"},
{uf:"TO",status:true,link:"https://www.simplifica.to.gov.br/certidao-online/inteiro-teor?tipo_evento=cs&evento%5B%5D=655"}

]

function carregarEstados(lista){

const container = document.getElementById("listaEstados")

container.innerHTML=""

lista.forEach(e=>{

let card = document.createElement("div")
card.className="card"

if(e.status){

card.innerHTML=`
<div class="estado">${e.uf}</div>
<a class="btn disponivel" target="_blank" href="${e.link}">
Consultar
</a>
`

}else{

card.innerHTML=`
<div class="estado">${e.uf}</div>
<div class="btn indisponivel">
${e.msg}
</div>
`

}

container.appendChild(card)

})

}

carregarEstados(estados)

document.getElementById("busca").addEventListener("keyup",function(){

let texto = this.value.toUpperCase()

let filtrado = estados.filter(e => e.uf.includes(texto))

carregarEstados(filtrado)

})