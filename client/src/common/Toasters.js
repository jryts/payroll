import React, { useState } from 'react'
import {
    CToast,
    CToastBody,
    CToastHeader,
    CToaster,
} from '@coreui/react'

const Toasters = (props) => {
    const [position, setPosition] = useState('top-right');
    const [closeButton, setCloseButton] = useState(true);
    const [fade, setFade] = useState(true);

    const {toaster,title,msg,bgColor} = props;

    return (
        <>
            <CToaster  position={position} >
                <CToast
                    show={toaster}
                    // autohide={autohide}
                    fade={fade}
                >
                    <CToastHeader closeButton={closeButton} style={{backgroundColor:bgColor,color:"#fff"}}>
                        {title}
                        </CToastHeader>
                    <CToastBody>
                       {msg}
                    </CToastBody>
                </CToast>
            </CToaster>
        </>
    )
}

export default Toasters;
