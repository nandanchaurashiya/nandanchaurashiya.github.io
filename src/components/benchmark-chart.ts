import * as echarts from "echarts/core";
import { BarChart, HeatmapChart } from "echarts/charts";
import { GridComponent, LegendComponent, TooltipComponent, VisualMapComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([BarChart, HeatmapChart, GridComponent, LegendComponent, TooltipComponent, VisualMapComponent, CanvasRenderer]);

export type ChartData =
  | {kind:"bar"; labels:string[]; unit:string; series:{name:string;values:number[]}[]}
  | {kind:"heatmap"; labels:string[]; unit:string; ages:string[]; points:[number,number,number][]};

export function draw(el: HTMLElement, data: ChartData) {
  const heat = data.kind === "heatmap";
  el.style.height = Math.max(350, data.labels.length * (heat ? 25 : 47) + 100) + "px";
  const chart = echarts.init(el);
  chart.setOption({
    animation:false, color:["#14657b","#ac6636"], legend:{show:!heat},
    tooltip:{trigger:heat ? "item" : "axis", confine:true, renderMode:"richText",
      ...(heat ? {formatter:(p:{value:[number,number,number]}) => {
        const [x,y,v] = p.value; return data.labels[y]+" · month "+data.ages[x]+"\n"+v+"%";
      }} : {valueFormatter:(v:number)=>v+data.unit})},
    grid:{left:heat ? 65 : "35%",right:18,top:45,bottom:heat ? 62 : 38},
    xAxis:heat ? {type:"category",data:data.ages} : {type:"value"},
    yAxis:{type:"category",inverse:true,data:data.labels,axisLabel:{width:heat ? 58 : 100,overflow:"truncate",interval:0}},
    ...(heat ? {visualMap:{min:0,max:100,orient:"horizontal",bottom:0,left:"center",
      inRange:{color:["#edf5f4","#75b5b1","#155465"]}}} : {}),
    series:heat ? [{type:"heatmap",data:data.points}] : data.series.map(s=>({type:"bar",name:s.name,data:s.values}))
  });
  const resize = new ResizeObserver(()=>chart.resize());
  resize.observe(el);
  return () => { resize.disconnect(); chart.dispose(); };
}
