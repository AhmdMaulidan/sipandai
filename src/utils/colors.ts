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

export default getBgColor;
