

import React from 'react';

function Points(props) {
    const { data, xScale, yScale, height, width, selectedStation, setSelectedStation, tooltipX, setTooltipX, tooltipY, setTooltipY } = props;

    const handleMouseEnter = (station, event) => {
        setSelectedStation(station)
        setTooltipX(event.pageX)
        setTooltipY(event.pageY)
    }

    const handleMouseLeave = () => {
        setSelectedStation(null)
    }

    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue'
    }

    const getRadius = (selectedStation, station) => {
        return station === selectedStation ? 10 : 5
    }

    //Note: 
    //the if(data){...} means when data is not null, the component will return the points; otherwise, it returns <g></g>
    //we use the if ... else ... in this place so that the code can work with the SSR in Next.js;
    if(data){
        const circles = data.map((d, i) => (
            <circle
                key={i}
                cx={xScale(d.tripdurationS)}
                cy={yScale(d.tripdurationE)}
                r={getRadius(selectedStation, d.station)}
                fill={getColor(selectedStation, d.station)}
                stroke="black"
                strokeWidth="1"
                onMouseEnter={(event) => handleMouseEnter(d.station, event)}
            />
        ));

        let selectedCircle = null;
        if (selectedStation) {
            const selectedData = data.find(d => d.station === selectedStation);
            if (selectedData) {
                selectedCircle = (
                    <circle
                        key="selected"
                        cx={xScale(selectedData.tripdurationS)}
                        cy={yScale(selectedData.tripdurationE)}
                        r={getRadius(selectedStation, selectedData.station)}
                        fill={getColor(selectedStation, selectedData.station)}
                        stroke="black"
                        strokeWidth="1"
                        onMouseLeave={handleMouseLeave}
                    />
                );
            }
        }

        return <g>
            {selectedStation && <rect width={width} height={height} fill="yellow" opacity={0.5} />}
            {circles}
            {selectedCircle}
        </g>
    } else {
        return <g></g>
    }
}

export default Points