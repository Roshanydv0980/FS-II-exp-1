import useForm from "./hooks/useForm.jsx";

function Form() {
  const { values, errors, handleChange, validate } = useForm({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form Submitted");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <p>{errors.name}</p>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <p>{errors.email}</p>

      <input name="password" placeholder="Password" onChange={handleChange} />
      <p>{errors.password}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
