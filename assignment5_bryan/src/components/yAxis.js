
// - `<YAxis />` has the following properties,
// - yScale: the scale of y-axis
// - height: the height of the scatter plot
// - axisLabel: the name of the axis

import { useRef, useEffect } from "react";
import * as d3 from "d3";

function YAxis(props){
    const { yScale, height, axisLable } = props;
    const axisRef = useRef();

    useEffect(() => {
        if (yScale && axisRef.current) {
            d3.select(axisRef.current).call(d3.axisLeft(yScale));
        }
    }, [yScale]);


    if(yScale){
        return <g>
            <g ref={axisRef} />
             
        {/* //the if(yScale){...} means when xScale is not null, the component will return the y-axis; otherwise, it returns <g></g>
        //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
        //all your code should be put in this block. Remember to use typeof check if the xScale is linear or discrete. */}
            <text transform={`translate(20, 80) rotate(-90)`} textAnchor="middle">
                {axisLable}
            </text>
        </g>
    } else {
        return <g></g>
    }

}

export default YAxis