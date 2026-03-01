const getBgColor = (role: String) => {
  if (role == "admin") {
    return "bg-[#E27303]";
  }
  if (role == "auditor") {
    return "bg-[#0093DD]";
  } else {
    return "bg-[#08B786]";
  }
};

const getTextColor = (role: String) => {
  if (role == "admin") {
    return "text-[#E27303]";
  }
  if (role == "auditor") {
    return "text-[#0093DD]";
  } else {
    return "text-[#16604B]";
  }
};

const getBorderColor = (role: String) => {
  if (role == "admin") {
    return "border-[#E27303]";
  } else if (role == "auditor") {
    return "border-[#0093DD]";
  } else {
    return "border-[#08B786]";
  }
};

export { getBgColor, getTextColor, getBorderColor };
