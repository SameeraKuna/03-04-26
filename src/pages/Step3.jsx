import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react'
    
export default function Step3() {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);

    onSubmit: ({ resetForm }) => {
            setSubmitted(true);
            navigate(`/step4`);
            resetForm();
        }
    return(
        <>
        <h2>Terms & Agreement</h2>
        <label htmlFor="terms"><input type="checkbox" />I accept the terms and conditions.</label>
        <button type= "submit">Next</button>
        </>
    )

}