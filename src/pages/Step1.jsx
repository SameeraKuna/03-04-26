import { useFormik } from "formik";
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup";
function Step1() {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(null);
    const nameRegex = /^[A-Za-z][A-Za-z ' -]+$/;

    const validationSchema = Yup.object({
    fullName: Yup.string()
      .trim()
      .required("First name required")
      .min(3, "Minimum 3 characters required")
      .matches(nameRegex, "Invalid characters in first name"),
    
    email: Yup.string()
      .trim()
      .required("Email required")
      .email("Invalid email format"),

    age: Yup.number()
      .typeError("Age must be a number")
      .required("Age required")
      .min(1, "Enter valid age (1–120)")
      .max(120, "Enter valid age (1–120)") })

    const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      age: "" },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
            setSubmitted(true);
            navigate(`/step2`);
            resetForm();
        }
  });
  return (
    <>
    <h1 style={{ color: "black" }}>Registration Page</h1>;
    <div className="container">
     <form onSubmit={formik.handleSubmit} className="form">
        <input
          name="fullName"
          placeholder="Full Name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.fullName}
        />
        {formik.touched.fullName && formik.errors.fullName && (
          <span>{formik.errors.fullName}</span>
        )}
        <input
          name="email"
          placeholder="Email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
        />
        {formik.touched.email && formik.errors.email && (
          <span>{formik.errors.email}</span>
        )}
        <input
          name="age"
          type="number"
          placeholder="Age"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.age}
        />
        {formik.touched.age && formik.errors.age && (
          <span>{formik.errors.age}</span>
        )}
        <button type="submit">Next</button>
      </form>
    </div>
    </>

  ) 
}
export default Step1;


    