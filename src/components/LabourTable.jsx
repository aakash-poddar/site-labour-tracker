import { useNavigate } from "react-router-dom";

export default function LabourTable({ data = [], onEdit, onDelete }) {

  const navigate = useNavigate();
  
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>UID</th>
          <th>Project Name</th>
          <th>Project Engineer</th>
          <th>Work Type</th>
          <th>Labour Category</th>
          <th>No. of Labour</th>
          <th>Head</th>
          <th>Contractor Name</th>
          {/* <th>Work Description</th> */}
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
         {data.length === 0 ? (
          <tr>
            <td colSpan="9" style={{ textAlign: "center", padding: "10px" }}>
              ❌ No Data Found
            </td>
          </tr>
        ) : (
        data.map((r) => (
          <tr key={r.UID}>
            <td>{r.UID}</td>
            <td>{r.Project_Name_1}</td>
            <td>{r.Project_Engineer_1}</td>
            <td>{r.Work_Type_1}</td>
            <td>{r.Labour_Category_1}</td>
            <td>{r.Number_Of_Labour_1}</td>
            <td>{r["Head Of Contracter/Company_1"]}</td>
            <td>{r.Name_Of_Contractor_1}</td>
             {/* {console.log(data[0])}  */}  
            {/* <td>{r.Work_Description_1}</td> */}

            <td>
              <button
                style={{ background: "orange", marginRight: 5 }}
                onClick={() => navigate(`/edit/${r.UID}`)}
              >
                <i className="fa-regular fa-pen-to-square"></i>
              </button>

              <button
                style={{ background: "red", color: "#fff" }}
                onClick={() => onDelete(r.UID)}
              >
                <i className="fa-solid fa-trash-can"></i>
              </button>
            </td>
          </tr>
        ))
      )}
      </tbody>
    </table>
  );
}
