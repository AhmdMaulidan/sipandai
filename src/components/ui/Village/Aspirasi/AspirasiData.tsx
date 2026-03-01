export default function AspirasiData({
  total,
  text,
  colorText,
  bgColor,
}: {
  total: number;
  text: string;
  colorText: string;
  bgColor: string;
}) {
  return (
    <div className={`${bgColor} w-fit p-3 rounded-2xl text-left pr-20`}>
      <p className={`${colorText}  text-md mb-1 font-bold`}>{text}</p>
      <h1 className={`font-bold text-3xl ${colorText}`}>{total}</h1>
    </div>
  );
}
