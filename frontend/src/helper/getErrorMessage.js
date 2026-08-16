export default function getErrorMessage(error) {
  const data = error?.response?.data;

  if (!data) {
    return {
      title: "Request failed",
      message: "Something went wrong. Please try again.",
    };
  }

  // Plain string response
  if (typeof data === "string") {
    return {
      title: "Request failed",
      message: data,
    };
  }

  // DRF: {"detail": "..."}
  if (data.detail) {
    return {
      title: "Request failed",
      message: data.detail,
    };
  }

  // DRF: {"non_field_errors": ["..."]}
  if (data.non_field_errors?.length) {
    return {
      title: "Request failed",
      message: data.non_field_errors[0],
    };
  }

  // Field validation errors
  const field = Object.keys(data)[0];

  if (field) {
    const value = data[field];
    const message = Array.isArray(value) ? value[0] : value;

    const title = field
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      title,
      message,
    };
  }

  return {
    title: "Request failed",
    message: "Something went wrong. Please try again.",
  };
}
