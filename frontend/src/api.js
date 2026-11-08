const API_URL = "http://127.0.0.1:8000";


/* =========================================================
   GET ALL CASES
   ========================================================= */

export async function getCases() {
  const response = await fetch(
    `${API_URL}/cases/`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to load cases"
    );
  }

  return await response.json();
}


/* =========================================================
   GET ONE CASE
   ========================================================= */

export async function getCase(
  caseId
) {
  const response = await fetch(
    `${API_URL}/cases/${caseId}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to load case"
    );
  }

  return await response.json();
}


/* =========================================================
   CREATE CASE
   ========================================================= */

export async function createCase(
  caseData
) {
  const response = await fetch(
    `${API_URL}/cases/`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        case_number:
          caseData.case_number,

        title:
          caseData.title,

        description:
          caseData.description,

        status:
          caseData.status || "open",

        priority:
          caseData.priority || "medium",
      }),
    }
  );


  if (!response.ok) {

    const errorText =
      await response.text();

    throw new Error(
      errorText ||
        "Failed to create case"
    );
  }


  return await response.json();
}