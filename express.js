localStorage.setItem("chainge_profile", JSON.stringify({
    n: fullName,
    b: businessName
}));

async function saveBusinessProfile(profile) {
    const response = await fetch("/api/businesses/me", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("chainge_access_token")}`
        },
        body: JSON.stringify(profile)
    });

    if (!response.ok) {
        throw new Error("Unable to save business profile");
    }

    return await response.json();
}