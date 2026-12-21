import Image from "next/image"

export function Artwork({project,item}){
  if(item.image) return <Image src={item.image} unoptimized width={1000} height={600}
    className="max-h-[52vh] w-full rounded-xl bg-muted object-contain" alt={item.title}/>
  const index=project.deliveries.indexOf(item)
  const color=[project.color,"#e5e5db","#ff9566","#bcb1fe","#99cfc3"][index]
  return <svg viewBox="0 0 560 306" role="img" aria-label={project.brand+" "+item.title+" concept"} className="artwork">
    <rect width="560" height="306" fill={color}/>
    <g transform={`translate(451 158) rotate(${index*25})`}>
      {Array.from({length:14},(_,i)=><ellipse key={i} rx="46" ry="122" cy="-51"
        transform={`rotate(${i*360/14})`} fill="#20231f" stroke={color} strokeWidth="1.2"/>)}
      <circle r="31" fill={color}/>
    </g>
    <g fill="#20231f">
      <text x="28" y="37" fontWeight="700" fontSize="12" letterSpacing="2">DESIGN SERIES / 0{index+1}</text>
      <text x="24" y="161" fontWeight="800" fontSize={project.brand.length>6?52:85} letterSpacing="-4">{project.brand}</text>
      <text x="30" y="187" fontSize="16">{item.title}</text>
      <path d="M30 250h202" stroke="currentColor"/>
      <text x="30" y="275" fontSize="12">Studio Desk</text><text x="197" y="275" fontSize="12">V.0{item.version}</text>
    </g>
  </svg>
}
