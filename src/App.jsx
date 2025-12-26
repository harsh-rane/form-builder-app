import DynamicForm from "./components/DynamicForm";
import formSchema from "./data/formSchema";

function App() {
  return (
    <div
      className="
        min-h-screen
        w-full
        bg-linear-to-br
        from-[#F3ECFF]
        via-[#EAF7F5]
        to-[#FFF4EC]
        flex
        justify-center
        py-4
        overflow-y-auto
      "
    >
      <DynamicForm schema={formSchema} />
    </div>
  );
}

export default App;
