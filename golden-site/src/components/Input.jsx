function Input({ name, placeholder, onChange }) {
    return (
      <input
        name={name}
        placeholder={placeholder}
        onChange={onChange}
      />
    );
  }
  
  export default Input;