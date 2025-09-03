
export default function Bai05() {
  return (
    <div className="relative border p-4 bg-blue-200 w-[200px] h-[200px] rounded-lg">
      <p className="font-bold">Relative parent</p>
      <div className="absolute bottom-0 left-0 bg-blue-500 text-white p-2 rounded ">
        <p>Absolute child</p>
      </div>
    </div>
  )
}
