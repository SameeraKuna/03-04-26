import { Link, Outlet } from "react-router-dom";
import Steps from "./Steps";
function Home() {
  return (
    <div>
      <h1>Welcome to Homepage</h1>
      <nav>
        <Link to="step1">Step 1</Link>
        <Link to="step2">Step 2</Link>
        <Link to="step3">Step 3</Link>
        <Link to="step4">Step 4</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default Home;












// import { useFormik } from "formik";
// import * as Yup from "yup";
// function Home() {
//     const nameRegex = /^[A-Za-z][A-Za-z ' -]+$/;

//     const validationSchema = Yup.object({
//     fullName: Yup.string()
//       .trim()
//       .required("First name required")
//       .min(3, "Minimum 3 characters required")
//       .matches(nameRegex, "Invalid characters in first name"),
    
//     email: Yup.string()
//       .trim()
//       .required("Email required")
//       .email("Invalid email format"),

//     age: Yup.number()
//       .typeError("Age must be a number")
//       .required("Age required")
//       .min(1, "Enter valid age (1–120)")
//       .max(120, "Enter valid age (1–120)") })

//     const formik = useFormik({
//     initialValues: {
//       fullName: "",
//       email: "",
//       age: "" },
//     validationSchema,
//     onSubmit: (values, { resetForm }) => {
//       console.log(values);
//       alert("Form submitted successfully!");
//       resetForm();
//     },
//   });
//   return (
//     <>
//     <h1 style={{ color: "black" }}>Registration Page</h1>;
//     <div className="container">
//      <form onSubmit={formik.handleSubmit} className="form">
//         <input
//           name="fullName"
//           placeholder="Full Name"
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//           value={formik.values.fullName}
//         />
//         {formik.touched.fullName && formik.errors.fullName && (
//           <span>{formik.errors.fullName}</span>
//         )}
//         <input
//           name="email"
//           placeholder="Email"
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//           value={formik.values.email}
//         />
//         {formik.touched.email && formik.errors.email && (
//           <span>{formik.errors.email}</span>
//         )}
//         <input
//           name="age"
//           type="number"
//           placeholder="Age"
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//           value={formik.values.age}
//         />
//         {formik.touched.age && formik.errors.age && (
//           <span>{formik.errors.age}</span>
//         )}

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//     </>

//   ) 
// }
// export default Home;


    