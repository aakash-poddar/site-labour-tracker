import LabourForm from "../components/LabourForm";
import { postData, updateData } from "../api";
import { useState } from "react";

export default function FormPage() {
  const [editData, setEditData] = useState(null);

  const submit = async data => {
    editData ? await updateData(data) : await postData(data);
    alert("Saved Successfully");
    setEditData(null);
  };

  return (
    <LabourForm
      onSubmit={submit}
      editData={editData}
      onCancel={() => setEditData(null)}
    />
  );
}
