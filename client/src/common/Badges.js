/** 
* @desc - Defines a custom Badge component
* @param - string color
* @param - string text
* @return - Badges
* @author - Gevie l. Pitogo - hehe
**/
import React, { useEffect, useState } from 'react'
import {
    CBadge,
} from '@coreui/react'


const Badges = (props) => {
    const {color,text,...rests} = props;
    return (
        <>
            <CBadge color={color} {...rests}>
                {text}
            </CBadge>
        </>
    )
}


export default Badges;
