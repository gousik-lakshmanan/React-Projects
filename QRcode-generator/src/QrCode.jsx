import { useState } from "react"

export const QrCode = () => {
    const[img, setImg] = useState("");
    const[loading, setLoading] = useState(false);
    const[qrData, setQrData] = useState("https://tutorjoes.in/");
    const[qrSize, setQrSize] = useState("150");

    async function generateQR(){
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=${qrSize}x${qrSize}`;
            setImg(url);
        }catch(error){
            console.error("Error generating QR code:", error);
        }finally{
            setLoading(false);
        }
    };

    function downloadQR(){
        fetch(img)
           .then((response) => response.blob())
           .then((blob) =>{
            const link = document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download="qr.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
           }).catch((error) =>{
            console.error("Error downloading QR code:", error);
           });
    }

    return (
        <div className="app-container">
            <h1>QR-CODE GENERATOR</h1>
            {loading && <p>Loading...</p>}
            <img src={img} alt="" className="QrImage" />
            <div>
                <label htmlFor="dataInput" className="input-label">
                    Data for QR Code:
                </label>
                <input type="text" id="dataInput" placeholder="Enter data for QR Code" 
                value={qrData} onChange={(e) => setQrData(e.target.value)} />
                <label htmlFor="sizeInput" className="input-label">
                    Image size (e.g., 150):
                </label>
                <input type="text" id="sizeInput" placeholder="Enter Image Size" 
                value={qrSize} onChange={(e) => setQrSize(e.target.value)} />
                <button className="generate-button" onClick={generateQR} disabled={loading}>Generate QR Code</button>
                <button className="download-button" onClick={downloadQR}>Download QR Code</button>
            </div>
            <p className="footer">Designed By <a href="#">Gousik L</a></p>
        </div>
    )
}
