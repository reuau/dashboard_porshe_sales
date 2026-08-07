let chart=new ApexCharts(document.querySelector('#chart'),{
chart:{type:'bar',background:'transparent'},
theme:{mode:'dark'},
series:[{name:'Vendas',data:[]}],
xaxis:{categories:[]}
});chart.render();
document.getElementById('excel').addEventListener('change',e=>{
const f=e.target.files[0];if(!f)return;
const r=new FileReader();
r.onload=x=>{
const wb=XLSX.read(x.target.result,{type:'binary'});
const ws=wb.Sheets[wb.SheetNames[0]];
const data=XLSX.utils.sheet_to_json(ws);
document.getElementById('kpiVendas').textContent=data.length;
chart.updateOptions({xaxis:{categories:data.map((_,i)=>i+1)},
series:[{data:data.map(()=>1)}]});
};
r.readAsBinaryString(f);
});
