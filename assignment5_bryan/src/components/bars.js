
import React from 'react';

function Bars(props) {
    const { data, xScale, yScale, height, selectedStation, setSelectedStation } = props;

     const handleMouseEnter = (station) => {
        setSelectedStation(station)
    }

    const handleMouseLeave = () => {
        setSelectedStation(null)
    }

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue'
    }

    //Note: 
    //the if(data){...} means when data is not null, the component will return the bars; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    // pay attention to the height of the bars, it should be height-yScale(d.start)}
    if(data){
        return <g> 
            {data.map((d, i) => (
                    <rect
                    key={i}
                    x={xScale(d.station)}
                    y={yScale(d.start)}
                    width={xScale.bandwidth()}
                    height={height - yScale(d.start)}
                    fill={getColor(selectedStation, d.station)}
                    stroke="black"
                    strokeWidth={1}
                    onMouseEnter={() => handleMouseEnter(d.station)}
                    onMouseLeave={handleMouseLeave}
                    />
                ))}
            </g>
    } else {
        return <g></g>
    }
}

export default Bars