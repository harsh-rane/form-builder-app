const formSchema = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    required: true
  },
  {
    name: "email",
    label: "Email",
    type: "text",
    required: true
  },
  {
    name: "gender",
    label: "Gender",
    type: "select",
    required: true,
    options: ["Male", "Female", "Other"]
  },
  {
    name: "subscribe",
    label: "Subscribe to get notifications",
    type: "checkbox",
    required: false
  },
  {
    name: "address",
    label: "Address",
    type: "group",
    fields: [
      {
        name: "city",
        label: "City",
        type: "text",
        required: true
      },
      {
        name: "pincode",
        label: "Pincode",
        type: "text",
        required: false
      }
    ]
  }
];

export default formSchema;
