import Points from "./points";
import XAxis from "./xAxis";
import YAxis from "./yAxis";

function ScatterPlot(props){
    const { offsetX, offsetY, data, xScale, yScale, height, width, selectedStation, setSelectedStation, tooltipX, setTooltipX, tooltipY, setTooltipY} = props;
    //task1: transform the <g> with the offsets so that the barchart can show properly 
    //task2: import the components needed and uncomment the components in the return 
    return <g transform={`translate(${offsetX}, ${offsetY})`}>
           <Points data={data} xScale={xScale} yScale={yScale} height={height} width={width} selectedStation={selectedStation} setSelectedStation={setSelectedStation} tooltipX={tooltipX} setTooltipX={setTooltipX} tooltipY={tooltipY} setTooltipY={setTooltipY}/>
           <YAxis yScale={yScale} height={height} axisLable={"Trip duration end in"}/>
           <XAxis xScale={xScale} height={height} width={width} axisLable={"Trip duration start from"}/>
        </g>
}

export default ScatterPlot