import type { Metadata } from "next"
import { getDolarOfimundo } from "@/lib/dolar"

export const dynamic = "force-dynamic"
export const revalidate = 60

export const metadata: Metadata = {
  title: " Dolar Ofimundo",
  description: "Dolar Ofimundo",
}

export default async function DolarIntranetPage() {
  const dolar = await getDolarOfimundo()

  return (
    <>
      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background-image: url('/img_dolar.png') !important;
          background-repeat: no-repeat !important;
          background-attachment: fixed !important;
          background-size: 100% 100% !important;
        }
        .main {
          border: 0px;
          float: left;
          min-height: 150px;
          margin: 1px;
          padding: 10px;
          width: 90%;
          position: relative;
        }
        .gfg {
          font-size: 40px;
          color: green;
          font-weight: bold;
          text-align: center;
        }
        .geeks {
          text-align: center;
        }
        #bottom1 {
          position: absolute;
          top: 100px;
          left: 0;
        }
        #bottom2 {
          position: absolute;
          top: 125px;
          left: 0;
        }
        #bottom {
          position: absolute;
          top: 150px;
          left: 0;
        }
      `}</style>
      <div className="main">
        <div id="bottom1">
          <span
            style={{
              color: "#ffffff",
              fontSize: "19px",
              fontFamily: "Tahoma,Arial,sans-serif",
            }}
          >
            <strong>Dolar Ofimundo</strong>
          </span>
        </div>
        <div id="bottom2">
          <span
            style={{
              color: "#ffffff",
              fontSize: "19px",
              fontFamily: "Tahoma,Arial,sans-serif",
            }}
          >
            <strong>{dolar.fecha} </strong>
          </span>
        </div>
        <div id="bottom">
          <span
            style={{
              color: "#ffffff",
              fontSize: "19px",
              fontFamily: "Tahoma,Arial,sans-serif",
            }}
          >
            <strong>{dolar.valorFormateado}  </strong>
          </span>
        </div>
      </div>
    </>
  )
}
