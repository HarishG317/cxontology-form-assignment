module.exports = async function (context, req) {
  const body = req.body || {};

  const requiredFields = [
    "firstName",
    "lastName",
    "businessEmail",
    "companyName",
    "jobTitle",
  ];

  const missingFields = requiredFields.filter((field) => !body[field]);

  if (missingFields.length > 0) {
    context.res = {
      status: 400,
      body: {
        success: false,
        message: "Please fill out all required fields.",
        missingFields,
      },
    };
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(body.businessEmail)) {
    context.res = {
      status: 400,
      body: {
        success: false,
        message: "Please enter a valid business email address.",
      },
    };
    return;
  }

  console.log("New contact form submission:", {
    firstName: body.firstName,
    lastName: body.lastName,
    businessEmail: body.businessEmail,
    companyName: body.companyName,
    jobTitle: body.jobTitle,
    message: body.message,
    submittedAt: new Date().toISOString(),
  });

  context.res = {
    status: 200,
    body: {
      success: true,
      message:
        "Thank you! Your message has been submitted successfully. A member of our team will reach out soon.",
    },
  };
};