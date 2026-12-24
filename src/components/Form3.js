import React from "react";
import { useForm } from "react-hook-form";
import { userSchema } from "../schemas/userSchema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function Form3() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: "onChange",
  });

  const onSubmit = (values) => {
    console.log(values.name, values.email, values.age);
    alert("Registration was successful");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1>Resgiter</h1>

      <section>
        <label>Name </label>
        <input {...register("name")} />

        <span style={{ color: "red" }}>{errors.name?.message}</span>
      </section>

      <section>
        <label>Email</label>
        <input type="email" {...register("email")} />

        <span style={{ color: "red" }}>{errors.email?.message}</span>
      </section>

      <section>
        <label>Age</label>
        <input type="number" {...register("age", { valueAsNumber: true })} />

        <span style={{ color: "red" }}>{errors.age?.message}</span>
      </section>

      <section>
        <label>Password</label>
        <input type="password" {...register("password")} />

        <span style={{ color: "red" }}>{errors.password?.message}</span>
      </section>
      <section>
        <button type="submit">Submit</button>
      </section>
    </form>
  );
}
