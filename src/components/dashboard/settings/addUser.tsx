import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useQuickAddStaff } from "@/src/hooks/dashboardQueries/useSettings";
import { QuickAddStaffPayload } from "@/src/types/staff";
import { PrimarySelection } from "@/src/components/inputs/select";
import { PasswordRequirements } from "@/src/components/inputs/PasswordRequirements";

const quickAddStaffSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone_number: Yup.string().required("Phone number is required"),
  gender: Yup.string().oneOf(["male", "female"]).required("Gender is required"),
  role: Yup.string().oneOf(["STAFF", "ADMIN"]).required("Role is required"),
  password: Yup.string()
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_#])[A-Za-z\d@$!%*?&_#]{8,64}$/,
      "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character"
    )
    .required("Password is required"),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

export default function AddUser() {
  const quickAddStaff = useQuickAddStaff();

  const formik = useFormik<QuickAddStaffPayload>({
    initialValues: {
      name: "",
      email: "",
      phone_number: "",
      gender: "male",
      role: "STAFF",
      password: "",
      confirm_password: "",
    },
    validationSchema: quickAddStaffSchema,
    onSubmit: (values, { resetForm }) => {
      quickAddStaff.mutate(values, {
        onSuccess: () => {
          resetForm();
        },
      });
    },
  });

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
  ];

  const roleOptions = [
    { value: "STAFF", label: "Staff" },
    { value: "ADMIN", label: "Admin" },
  ];

  return (
    <div className="w-full space-y-8">
      <form
        onSubmit={formik.handleSubmit}
        className="w-full border-[1px] rounded-[10px] md:p-6 p-4 lg:p-8 bg-primary/[4%] font-manrope border-primary/[40%] items-start space-y-4"
      >
        <p className="text-base md:text-lg lg:text-[25px] leading-[37.5px] font-[500] text-neutral-800 pb-2">
          Add new user
        </p>

        <PrimaryInput
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name ? formik.errors.name : undefined}
          bg="border-primary/[40%] bg-primary/[4%] text-gray"
          placeholder="John Doe"
          type="text"
          label="Full Name"
          labelVariant="plain"
        />
        <PrimaryInput
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : undefined}
          bg="border-primary/[40%] bg-primary/[4%] text-gray"
          placeholder="johndoe@example.com"
          type="email"
          label="Email"
          labelVariant="plain"
        />

        <PrimaryInput
          name="phone_number"
          value={formik.values.phone_number}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.phone_number ? formik.errors.phone_number : undefined
          }
          bg="border-primary/[40%] bg-primary/[4%] text-gray"
          placeholder="+234..."
          type="tel"
          label="Phone Number"
          labelVariant="plain"
        />

        <PrimarySelection
          label="Gender"
          name="gender"
          placeholder="Select gender"
          value={formik.values.gender}
          onChange={(e) => {
            const value = e.target.value as "male" | "female";
            if (value === "male" || value === "female") {
              formik.setFieldValue("gender", value);
            }
          }}
          onBlur={formik.handleBlur}
          options={genderOptions}
          variant="plain"
          error={formik.touched.gender ? formik.errors.gender : undefined}
        />

        <PrimarySelection
          label="Role"
          name="role"
          placeholder="Select role"
          value={formik.values.role}
          onChange={(e) => {
            const value = e.target.value as "STAFF" | "ADMIN";
            if (value === "STAFF" || value === "ADMIN") {
              formik.setFieldValue("role", value);
            }
          }}
          onBlur={formik.handleBlur}
          options={roleOptions}
          variant="plain"
          error={formik.touched.role ? formik.errors.role : undefined}
        />

        <PrimaryInput
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password ? formik.errors.password : undefined}
          bg="border-primary/[40%] w-full bg-primary/[4%] text-gray"
          type="password"
          label="Password"
          labelVariant="coloured"
        />
        <PasswordRequirements password={formik.values.password} />

        <PrimaryInput
          name="confirm_password"
          value={formik.values.confirm_password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.confirm_password
              ? formik.errors.confirm_password
              : undefined
          }
          bg="border-primary/[40%] w-full bg-primary/[4%] text-gray"
          type="password"
          label="Confirm Password"
          labelVariant="coloured"
        />

        <div className="flex items-end my-12 justify-end w-full">
          <PrimaryButton
            type="submit"
            width="w-full lg:h-[2.5rem] h-[2rem]"
            disabled={quickAddStaff.isPending}
          >
            {quickAddStaff.isPending ? "Adding..." : "Add User"}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}
