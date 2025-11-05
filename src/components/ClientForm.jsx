import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const ClientForm = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    firstName: "",
    applicationNo: "",
    phone: "",
    relation: "",
    permanentAddress: "",
    temporaryAddress: "",
    dob: "",
    classOfVehicle: "",
    dateOfEnrolment: "",
    learnersLicenseNo: "",
    expiryOfLL: "",
    mainTestDate: "",
    totalFee: "",
    paidFee: "",
    feeDiscount: "",
    totalClasses: "",
    classesAttended: "",
  });

  const [photo, setPhoto] = useState(null);
  const [licenseFile, setLicenseFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetch(`https://drivingschool-10em.onrender.com/api/client/${id}`)

        .then((res) => res.json())
        .then((data) => {
          setForm({
            firstName: data.firstName || "",
            applicationNo: data.applicationNo || "",
            phone: data.phone || "",
            relation: data.relation || "",
            permanentAddress: data.permanentAddress || "",
            temporaryAddress: data.temporaryAddress || "",
            dob: data.dob ? data.dob.split("T")[0] : "",
            classOfVehicle: data.classOfVehicle || "",
            dateOfEnrolment: data.dateOfEnrolment
              ? data.dateOfEnrolment.split("T")[0]
              : "",
            learnersLicenseNo: data.learnersLicenseNo || "",
            expiryOfLL: data.expiryOfLL ? data.expiryOfLL.split("T")[0] : "",
            mainTestDate: data.mainTestDate ? data.mainTestDate.split("T")[0] : "",
            totalFee: data.totalFee || "",
            paidFee: data.paidFee || "",
            feeDiscount: data.feeDiscount || "",
            totalClasses: data.totalClasses || "",
            classesAttended: data.classesAttended || "",
          });
        })
        .catch((err) => console.error("Error fetching client:", err));
    }
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      if (photo) formData.append("photo", photo);
      if (licenseFile) formData.append("licenseFile", licenseFile);

      const res = await fetch(
  `https://drivingschool-10em.onrender.com/api/client/update/${id}`,
  {
    method: "PUT",
    body: formData,
  }
);

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        alert("✅ Client details updated successfully!");
        window.location.href = "/clients";
      } else {
        alert("❌ Error saving details: " + (data.message || "Unknown error"));
      }
    } catch (err) {
      setLoading(false);
      alert("⚠️ Network error: " + err.message);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.title}>{id ? "Edit Client" : "Add Client"}</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Existing Inputs */}
          <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required style={styles.input} />
          <input name="applicationNo" placeholder="Application No" value={form.applicationNo} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>Upload Photo (optional)</label>
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} style={styles.fileInput} />
          <input name="phone" placeholder="Phone No" value={form.phone} onChange={handleChange} required style={styles.input} />
          <input name="relation" placeholder="Son/Wife/Daughter of" value={form.relation} onChange={handleChange} style={styles.input} />
          <textarea name="permanentAddress" placeholder="Permanent Address" value={form.permanentAddress} onChange={handleChange} style={styles.textarea}></textarea>
          <textarea name="temporaryAddress" placeholder="Temporary Address" value={form.temporaryAddress} onChange={handleChange} style={styles.textarea}></textarea>
          <label style={styles.label}>Date of Birth</label>
          <input type="date" name="dob" value={form.dob} onChange={handleChange} style={styles.input} />
          <input name="classOfVehicle" placeholder="Class of Vehicle (LMV / MCWG)" value={form.classOfVehicle} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>Date of Enrolment</label>
          <input type="date" name="dateOfEnrolment" value={form.dateOfEnrolment} onChange={handleChange} style={styles.input} />
          <input name="learnersLicenseNo" placeholder="Learner's License Number" value={form.learnersLicenseNo} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>Expiry Date of LL</label>
          <input type="date" name="expiryOfLL" value={form.expiryOfLL} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>Date of Main Test</label>
          <input type="date" name="mainTestDate" value={form.mainTestDate} onChange={handleChange} style={styles.input} />
          <label style={styles.label}>Upload License File (optional)</label>
          <input type="file" onChange={(e) => setLicenseFile(e.target.files[0])} style={styles.fileInput} />

          {/* 💰 New Fee/Class Inputs */}
          <h3 style={{ marginTop: "20px", color: "#1e3a8a" }}>Fee & Class Details</h3>
          <input name="totalFee" placeholder="Total Fee" value={form.totalFee} onChange={handleChange} style={styles.input} />
          <input name="paidFee" placeholder="Paid Fee" value={form.paidFee} onChange={handleChange} style={styles.input} />
          <input name="feeDiscount" placeholder="Fee Discount" value={form.feeDiscount} onChange={handleChange} style={styles.input} />
          <input name="totalClasses" placeholder="Total Classes" value={form.totalClasses} onChange={handleChange} style={styles.input} />
          <input name="classesAttended" placeholder="Classes Attended" value={form.classesAttended} onChange={handleChange} style={styles.input} />

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? "Saving..." : "Save Details"}
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f7fa, #e3f2fd, #ede7f6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "30px 0",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 8px 28px rgba(0, 0, 0, 0.15)",
    padding: "35px 25px",
    width: "90%",
    maxWidth: "460px",
  },
  title: {
    textAlign: "center",
    fontSize: "1.9rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "1rem",
    backgroundColor: "#f8fafc",
  },
  textarea: {
    padding: "12px 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    fontSize: "1rem",
    backgroundColor: "#f8fafc",
    minHeight: "70px",
  },
  label: {
    color: "#475569",
    fontWeight: "500",
  },
  fileInput: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px dashed #a0aec0",
    backgroundColor: "#f9fafb",
  },
  btn: {
    background: "linear-gradient(90deg, #3b82f6, #2563eb)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "1rem",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default ClientForm;
