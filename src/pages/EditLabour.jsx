import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { updateData } from "../api";
import "./EditLabour.css";

const PROJECT_ENGINEERS = [
  "Aakash Chouhan/आकाश चौहान",
  "Bhimrao Wagh/भीमराव वाग",
  "Harsh Barman/हर्ष बर्मन",
  "Janmjay Sinotiya/जन्मजय सिनोटिया",
  "Karan Singh/करन सिंह",
  "Lalita Shirohiya/ललिता शिरोहिया",
  "Makhan Rajak/माखन रजक",
  "Mohit Verma/मोहित वर्मा",
  "Rahul Chouhan/राहुल चौहान",
  "Ravi Rajak/रवि रजक",
  "Ravindra Kumar/रविन्द्र कुमार",
  "Sandeep Prajapati/संदीप प्रजापति",
  "Shubham Singh/शुभम सिंह",
  "Sourabh Shrivastva/सौरभ श्रीवास्तव",
  "Vaibhav Yadav/वैभव यादव",
  "Vijay Patil/विजय पाटिल",
  "Vinod Gayakwad/विनोद गायakwad",
  "Vivek Raikhere/विवेक रायखेरे"
];

const PROJECTS = [
  "Agrawal Ji Site/अग्रवाल जी साइट",
  "Ahuja Ji Site/आहूजा जी साइट",
  "Chandanpura Site/चंदनपुरा साइट",
  "Choudhary Ji Site/चौधरी जी साइट",
  "Dimensions Office/डाइमेंशन कार्यालय",
  "Dr. Manish Jain Site/डॉ. मनीष जैन साइट",
  "Dr. Shrikant Jain Site/डॉ. श्रीकांत जैन साइट",
  "Dubey Ji Site/दुबे जी साइट",
  "Gupta Ji Block C (Falcon)",
  "Gupta Ji Block B (Surya Billtech)",
  "Gupta Ji Block D (R.S Construction)",
  "Rajeev Abbot Ji Site/राजीव एबोट साइट",
  "Rajesh Gupta Ji Site/राजेश गुप्ता साइट",
  "Rana Ji Site/राणा जी साइट",
  "Rcc Office/आरसीसी कार्यालय",
  "RNTU/आरएनटीयू",
  "Scope College/स्कोप कॉलेज",
  "The Address A66/द एड्रेस",
  "VRN Inc Office/वीआरएन कार्यालय",
  "Wallia Ji App/वालिया जी अपा",
  "Wallia Ji Commercial/वालिया जी कमर्शियल",
  "Wallia Ji House/वालिया जी हाउस",
  "Signature Heritage/सिग्नेचर हेरिटेज"
];

const WORK_TYPES = ["RCC", "Plumbing", "Electrical", "Finishing", "Other"];
const LABOUR_CATEGORIES = ["Mason", "Helper", "Electrician", "Plumber", "Carpenter"];

export default function EditLabour({ data, setData }) {
  const { uid } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    UID: "",
    Project_Name_1: "",
    Project_Engineer_1: "",
    Work_Type_1: "",
    Labour_Category_1: "",
    Number_Of_Labour_1: "",
    Date_Of_Required_1: "",
    "Head Of Contracter/Company_1": "",
    Name_Of_Contractor_1: "",
    Work_Description_1: "",
    Remark_1: ""
  });

  // ✅ AUTO FILL (SAFE)
  useEffect(() => {
    if (!data || data.length === 0) return;

    const row = data.find(d => String(d.UID) === String(uid));
    if (!row) return;

    setForm({
      UID: row.UID,
      Project_Name_1: row.Project_Name_1 || "",
      Project_Engineer_1: row.Project_Engineer_1 || "",
      Work_Type_1: row.Work_Type_1 || "",
      Labour_Category_1: row.Labour_Category_1 || "",
      Number_Of_Labour_1: row.Number_Of_Labour_1 || "",
      Date_Of_Required_1: row.Date_Of_Required_1
        ? row.Date_Of_Required_1.split("T")[0]
        : "",
      "Head Of Contracter/Company_1": row["Head Of Contracter/Company_1"] || "",
      Name_Of_Contractor_1: row.Name_Of_Contractor_1 || "",
      Work_Description_1: row.Work_Description_1 || "",
      Remark_1: row.Remark_1 || ""
    });

    setLoading(false);
  }, [uid, data]);

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // ✅ FINAL UPDATE HANDLER (FULLY FIXED)
  const handleUpdate = async () => {
    if (!form.UID) {
      alert("Data not loaded yet");
      return;
    }

    // 🔥 SANITIZED PAYLOAD (MOST IMPORTANT)
    const payload = {
      UID: Number(form.UID),
      Project_Name_1: form.Project_Name_1 || "",
      Project_Engineer_1: form.Project_Engineer_1 || "",
      Work_Type_1: form.Work_Type_1 || "",
      Labour_Category_1: form.Labour_Category_1 || "",
      Number_Of_Labour_1: form.Number_Of_Labour_1 ? Number(form.Number_Of_Labour_1) : 0,
      Date_Of_Required_1: form.Date_Of_Required_1 ? new Date(form.Date_Of_Required_1).toISOString() : "",
      "Head Of Contracter/Company_1": form["Head Of Contracter/Company_1"] || "",
      Name_Of_Contractor_1: form.Name_Of_Contractor_1 || "",
      Work_Description_1: form.Work_Description_1 || "",
      Remark_1: form.Remark_1 || ""
    };

    console.log("UPDATE PAYLOAD BEFORE SENDING:", payload);
    console.log("CURRENT FORM STATE:", form);

    try {
      const res = await updateData(payload);
      console.log("UPDATE RESPONSE FROM SHEET:", res);

      if (!res || !res.success) {
        alert("Update failed: " + (res?.message || "Unknown error"));
        console.error("API Response:", res);
        return;
      }

      // ⚠️ CRITICAL: Don't update local state yet - verify from server first
      // For now, reload data from Google Sheet to ensure accuracy
      alert("Updated Successfully! Refreshing data...");
      
      // Reload the page to get fresh data from Google Sheet
      window.location.href = "/";
      
    } catch (err) {
      console.error("Error during update:", err);
      alert("Something went wrong: " + err.message);
    }
  };

  if (loading) {
    return <h3>Loading...</h3>;
  }

  return (
    <div>
      <h2>Edit Labour</h2>

      <div className="grid">
        <div className="field">
          <label>Project Name</label>
          <select name="Project_Name_1" value={form.Project_Name_1} onChange={handleChange}>
            <option value="">Select</option>
            {PROJECTS.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Project Engineer</label>
          <select name="Project_Engineer_1" value={form.Project_Engineer_1} onChange={handleChange}>
            <option value="">Select</option>
            {PROJECT_ENGINEERS.map(e => <option key={e}>{e}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Work Type</label>
          <select name="Work_Type_1" value={form.Work_Type_1} onChange={handleChange}>
            <option value="">Select</option>
            {WORK_TYPES.map(w => <option key={w}>{w}</option>)}
          </select>
        </div>

        <div className="field">
          <label>Labour Category</label>
          <select name="Labour_Category_1" value={form.Labour_Category_1} onChange={handleChange}>
            <option value="">Select</option>
            {LABOUR_CATEGORIES.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>

        <div className="field">
          <label>No. of Labour</label>
          <input
            type="number"
            name="Number_Of_Labour_1"
            value={form.Number_Of_Labour_1}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Date Required</label>
          <input
            type="date"
            name="Date_Of_Required_1"
            value={form.Date_Of_Required_1}
            onChange={handleChange}
          />
        </div>

        <div className="field full">
          <label>Work Description</label>
          <textarea
            name="Work_Description_1"
            value={form.Work_Description_1}
            onChange={handleChange}
          />
          
        </div>
      </div>
      
      <button onClick={handleUpdate} className="update">
        Update
      </button>

      <button onClick={() => navigate("/")} className="cancel">
        Cancel
      </button>
    </div>
  );
}
