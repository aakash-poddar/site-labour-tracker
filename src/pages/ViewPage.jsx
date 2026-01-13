import LabourTable from "../components/LabourTable";
import { deleteData } from "../api";

export default function ViewPage({ data, loading, setData }) {

  const handleDelete = async (uid) => {
    //UI se delete
    setData(prev => prev.filter(row => row.UID !== uid));

    // Backend delete (background)
    try {
      await deleteData(uid);
      alert("Data deleted successfully.")
            
    } catch (err) {
      alert("Delete failed, please refresh.");
      console.error(err);
    }
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  return (
    <LabourTable
      data={data}
      onDelete={handleDelete}
    />
  );
}
