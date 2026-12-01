/** 
* @desc - Defines a custom Swal component
* @param - string title
* @param - string text
* @param - string icon
* @param - string confirmButtonText
* @param - string showCancelButton
* @return - no return, callback only after the promise
* @author - Gevie l. Pitogo - hehe
**/

import Swal from "sweetalert2";

const Alertwarning2 = (props) => {
    if(props===undefined){
        alert('please add params for SWAL');
        return;
    }

    const {callback,...restOfProps} = props;

    Swal.fire({
        ...restOfProps,
        showCloseButton: true,
        showCancelButton: true,
    })
        .then((result) => {
            if (result.value) {
                callback();
            }
        });
}


export default Alertwarning2;