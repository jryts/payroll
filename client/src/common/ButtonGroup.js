import React from 'react'
import { CButtonGroup, CButton } from '@coreui/react';
import { FontAwesomes } from '.';

const ButtonGroup = (props) => {
    const { params,parent } = props;

    const _displayParams = () => {
        const buttons = params.map((value,key) => {
            const {Click,bColor,bSize,bVariant,fColor,fIcon,fSize,bText,otherBProps} = value;

            return (
                <CButton
                    key={key}
                    size={bSize}
                    color={bColor}
                    variant={bVariant}
                    onClick={() => Click()}
                    {...otherBProps}
                >
                    <FontAwesomes
                        icon={fIcon}
                        size={fSize}
                        color={fColor} />
                        {bText!==null || bText!==undefined || bText!=="" ? bText:''}
                </CButton>
            );
        });
        return buttons;
    }

    return (
        <>
            <CButtonGroup {...parent}>
                {_displayParams()}
            </CButtonGroup>
        </>
    )
}



export default ButtonGroup;