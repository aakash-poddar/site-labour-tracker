const API ="https://script.google.com/macros/s/AKfycbysaOyhTWkSmyMnxqxM8BkaggqEV3TSrg-dpaFkxoeXDkpwE9H1vjzehiVttas-vzFOZA/exec";

export const getData = () => fetch(API).then(r => r.json());

export const postData = body =>
  fetch(API, { method: "POST", body: JSON.stringify(body) });

export const updateData = (body) => {
  const payload = {
    action: "update",
    ...body
  };
  console.log("API UPDATE PAYLOAD:", payload);
  
  return fetch(API, {
    method: "POST",
    body: JSON.stringify(payload)
  }).then(r => r.json());
};


export async function deleteData(uid) {
  const r = await fetch(API, {
    method: "POST",
    body: JSON.stringify({
      action: "delete",
      uid
    })
  });
  return await r.json();
}
