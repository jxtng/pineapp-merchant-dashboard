import { PrimarySelection } from "../../inputs/select";
import { PrimaryButton } from "../../button/button";
import * as Yup from "yup";
import { useFormik } from "formik";

const categoryOptions = [
  { label: "General Manager", value: "general_manager" },
  { label: "Human Resource", value: "human_resource" },
  { label: "Accounting", value: "accounting" },
  { label: "Service Manager", value: "service_manager" },
];

const roleOptions = [
  { label: "Inventory Manager", value: "inventory_manager" },
  { label: "Sales Steward", value: "sales_steward" },
  { label: "Service Manager", value: "service_manager" },
];

const permissionOptions = [
  { label: "Dashboard Tab", value: "dashboard" },
  { label: "Invoice Tab", value: "invoice" },
  { label: "Wallet Tab", value: "wallet" },
  { label: "Transaction Tab", value: "transaction" },
  { label: "Cashflow Tab", value: "cashflow" },
  { label: "Bank Tab", value: "bank" },
  { label: "Report Tab", value: "report" },
  { label: "Settings  Tab", value: "settings " },
];

const validationSchema = Yup.object({
  category: Yup.string()
    .oneOf(categoryOptions.map((c) => c.value))
    .required("Staff category is required"),
  role: Yup.string()
    .oneOf(roleOptions.map((r) => r.value))
    .required("Staff role is required"),
  permissions: Yup.object(
    Object.fromEntries(
      permissionOptions.map((permission) => [permission.value, Yup.boolean()])
    )
  ),
});

const NewPermission = () => {
  const formik = useFormik<Yup.InferType<typeof validationSchema>>({
    initialValues: {
      category: "",
      role: "",
      permissions: {},
    },
    validationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log(values);
    },
  });

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="w-full border-[1px] rounded-[10px] md:p-6 p-4 lg:p-8 bg-primary/[4%] font-manrope border-primary/[40%] items-start space-y-4"
    >
      <div className="space-y-2">
        <h2 className="text-2xl font-medium text-neutral-800">
          Staff Permission Control
        </h2>
        <p className="text-sm text-neutral-600">
          Create and manage access permissions for your staff members. Define
          roles and control which features they can access within the system.
        </p>
      </div>
      <PrimarySelection
        label="Select Staff Category"
        name="category"
        placeholder="Select Staff Category"
        value={formik.values.category}
        onChange={(e) => formik.setFieldValue("category", e.target.value)}
        onBlur={formik.handleBlur}
        options={categoryOptions}
        variant="plain"
        error={formik.touched.category ? formik.errors.category : undefined}
      />
      <PrimarySelection
        label="Role"
        name="role"
        placeholder="Select role"
        value={formik.values.role}
        onChange={(e) => {
          formik.setFieldValue("role", e.target.value);
        }}
        onBlur={formik.handleBlur}
        options={roleOptions}
        variant="plain"
        error={formik.touched.role ? formik.errors.role : undefined}
      />

      <div className="permissions">
        <div className="">Permission Control</div>
        <div className="rounded-lg border border-gray p-4 bg-white space-y-2">
          {permissionOptions.map(({ label, value }) => (
            <div
              className="flex items-center gap-4 p-2 border rounded-lg"
              key={value}
            >
              <input
                type="checkbox"
                name={value}
                id={value}
                checked={formik.values.permissions[value]}
                onChange={(e) => {
                  formik.setFieldValue(
                    `permissions.${value}`,
                    e.target.checked
                  );
                }}
                className="p-2"
              />
              <label htmlFor={value}>{label}</label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-end my-12 justify-end w-full">
        <PrimaryButton
          type="submit"
          className="w-full"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Adding..." : "Add"}
        </PrimaryButton>
      </div>
    </form>
  );
};

export default NewPermission;
