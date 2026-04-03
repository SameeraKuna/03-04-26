import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup"
 
function Step2() {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(null);
 
    const validationSchema = Yup.object({
        password: Yup.string()
            .min(6, "Password must be at least 6 characters")
            .required("Password is required"),
        confirmPassword: Yup.string()
                        .min(6, "Password must be at least 6 characters")
                        .required("Password is required")
                        .oneOf(ref(password))
    });
 
    const formik = useFormik({
        initialValues: {password: "",confirmPassword:"" },
        validationSchema,
        onSubmit: ({ resetForm }) => {
            setSubmitted(true);
            navigate(`/step3`);
            resetForm();
        }
    });
 
    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                 <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                />
                {formik.errors.password && <p style={{ color: "red" }}>{formik.errors.password}</p>}
 
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}
 
export default Step2;
 
