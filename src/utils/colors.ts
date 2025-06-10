  const getBgColor = (role: String) => {
    if(role == "pemerintah" ){
      return "bg-[#E27303]";
    }
    if(role == "auditor" ){
      return "bg-[#E27303]";
    }else{
    return "bg-[#08B786]";
  }
  };

  export default getBgColor;