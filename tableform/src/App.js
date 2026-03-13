import React from 'react';
import { useForm } from 'react-hook-form';

const App = () => {
  const { register, handleSubmit, reset ,  } = useForm();
  const onSubmit = data => {
    console.log(data); // Handle form submission data here
    reset(); // Reset the form after submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>MobileNumber</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <input {...register("name")} />
            </td>
            <td>
              <input {...register("MobileNumber")} />
            </td>
            <td>
              <input {...register("Email")} />
            </td>
          </tr>
        </tbody>
      </table>
      <button type="submit">Submit</button>
    </form>
  );
}

export default App;




