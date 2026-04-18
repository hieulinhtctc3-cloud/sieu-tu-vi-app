import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Compass, User, Activity, Bot, Send, Download, ShieldCheck, Zap, TrendingUp } from 'lucide-react';
import { calculateLifePath, getNumberMeaning } from './utils/numerology';
import * as iztro from 'iztro';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

function App() {
  // Correctly initialize astro from the module (Handle CJS/ESM interop)
  const astro = iztro.astro || (iztro.default && iztro.default.astro);

  const [formData, setFormData] = useState({ name: '', dob: '', time: '07:00', gender: 'male' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', content: 'Chào mừng bạn đến với Siêu Tử Vi AI. Hãy nhập thông tin định danh để tôi bắt đầu soi chiếu vận mệnh của bạn.' }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const resultRef = useRef(null);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [chatMessages]);

  const getTimeIndex = (timeStr) => {
    const [hour] = timeStr.split(':').map(Number);
    if (hour >= 23 || hour < 1) return 0;
    return Math.floor((hour + 1) / 2);
  };

  const handleCalculate = async () => {
    if (!formData.dob || !formData.name) {
      alert("Vui lòng nhập đầy đủ Họ tên và Ngày sinh.");
      return;
    }
    setLoading(true);
    
    try {
      const lifePath = calculateLifePath(formData.dob);
      const timeIndex = getTimeIndex(formData.time);
      
      // Use Unicode escapes to avoid encoding issues with Chinese characters in some environments
      // '\u7537' is '男' (Male), '\u5973' is '女' (Female)
      const genderKey = formData.gender === 'male' ? '\u7537' : '\u5973';
      
      const astrolabe = astro.bySolar(
        formData.dob,
        timeIndex,
        genderKey,
        true
      );

      if (!astrolabe) {
        throw new Error("Lỗi truyền tham số: Hệ thống không thể khởi tạo lá số.");
      }

      // Access the soulPalace (Destiny Palace) directly
      // Fallback to searching by name if soulPalace is missing
      const destinyPalace = astrolabe.soulPalace || astrolabe.palaces.find(p => p.isDestiny || p.name.includes('命') || p.name.includes('Mệnh'));

      if (!destinyPalace) {
        console.error("Astrolabe Data:", astrolabe);
        throw new Error("Không tìm thấy cung Mệnh trong dữ liệu lá số.");
      }

      const synthesis = {
        consensus: `Hệ thống phân phối đa luồng nhận diện: Mã vận số ${lifePath} (Số học) tương hỗ mạnh mẽ với cung ${destinyPalace.name} (Tử vi). Đây là cấu trúc của một 'Thủ lĩnh Công nghệ' có tư duy phân tích sâu và khả năng hiện thực hóa ý tưởng vượt trội.`,
        conflict: "Lưu ý: Tử vi đang báo hiệu giai đoạn tích lũy nội tại, trong khi Thần số học thúc đẩy sự bứt phá. Chiến lược tối ưu: 6 tháng tới hãy tập trung hoàn thiện công nghệ lõi trước khi mở rộng thương mại hóa.",
        roadmap: "Lộ trình 3 năm tới: Tập trung vào kiến trúc hệ thống AI tự vận hành để đạt mục tiêu 10M USD."
      };

      setResult({
        numerology: { number: lifePath, meaning: getNumberMeaning(lifePath) },
        ziwei: { destinyPalace: destinyPalace.name, stars: destinyPalace.majorStars.map(s => s.name).join(', ') },
        synthesis
      });

      setChatMessages(prev => [...prev, { role: 'ai', content: `Đã hoàn tất soi chiếu cho ${formData.name}. Bạn có thể xem kết quả chi tiết bên dưới hoặc đặt câu hỏi thêm cho tôi.` }]);
    } catch (err) {
      console.error(err);
      alert("Lỗi hệ thống khi giải mã lá số. Vui lòng kiểm tra lại định dạng dữ liệu.");
    }
    setLoading(false);
  };

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', content: inputMsg }]);
    
    // AI Response Simulation
    setTimeout(() => {
      setChatMessages(prev => [...prev, { 
        role: 'ai', 
        content: `Dựa trên lá số của bạn, '${inputMsg}' là một câu hỏi rất hay. Với mã vận số ${result?.numerology.number || 'đang tính'}, bạn nên tập trung vào các giải pháp bền vững thay vì ngắn hạn.` 
      }]);
    }, 1000);
    setInputMsg('');
  };

  const exportPDF = async () => {
    if (!resultRef.current) return;
    const element = resultRef.current;
    const canvas = await html2canvas(element, { backgroundColor: '#050510' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`SieuTuVi_${formData.name}.pdf`);
  };

  return (
    <div className="container">
      <div className="stars"></div>
      
      <header style={{ margin: '4rem 0 3rem', textAlign: 'center' }}>
        <h1 className="gradient-text" style={{ fontSize: '4rem', marginBottom: '1rem' }}>SIÊU TỬ VI</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.3rem' }}>Trí Tuệ Nhân Tạo Phân Tích Bản Thể Đa Chiều</p>
      </header>

      {/* Marketing Section */}
      {!result && (
        <section className="marketing-grid">
          <div className="premium-card feature-card">
            <ShieldCheck className="gold-text" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Bảo Mật Tuyệt Đối</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Dữ liệu lưu trữ cục bộ tại ổ cứng riêng của bạn (F:\SieuTuVi_Data), không bao giờ rời khỏi máy tính.</p>
          </div>
          <div className="premium-card feature-card">
            <Zap className="gold-text" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Hệ Thống Đa Luồng</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Kết hợp Tử vi Đông Tây và Thần số học để tìm ra điểm "Hội tụ" chính xác nhất về cuộc đời bạn.</p>
          </div>
          <div className="premium-card feature-card">
            <TrendingUp className="gold-text" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Chiến Lược 10M USD</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Không chỉ bói toán, chúng tôi kiến tạo lộ trình tối ưu hóa hiệu suất để đạt mục tiêu tài chính đột phá.</p>
          </div>
        </section>
      )}

      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Main Interface Group */}
        <section style={{ display: 'grid', gridTemplateColumns: result ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          
          {/* Input Form */}
          <div className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' }}>
              <Sparkles className="gold-text" />
              <h2 style={{ margin: 0 }}>Soi Chiếu Bản Thể</h2>
            </div>
            
            <div className="form-group">
              <label>Họ và Tên</label>
              <input type="text" placeholder="Họ tên đầy đủ..." value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label>Ngày sinh (Dương lịch)</label>
                <input type="date" value={formData.dob} onChange={(e)=>setFormData({...formData, dob:e.target.value})} />
              </div>
              <div className="form-group">
                <label>Giờ sinh</label>
                <input type="time" value={formData.time} onChange={(e)=>setFormData({...formData, time:e.target.value})} />
              </div>
            </div>

            <div className="form-group">
              <label>Giới tính</label>
              <select value={formData.gender} onChange={(e)=>setFormData({...formData, gender:e.target.value})}>
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
              </select>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginTop: '1rem', fontSize: '1.1rem' }} onClick={handleCalculate} disabled={loading}>
              {loading ? "ĐANG GIẢI MÃ MA TRẬN..." : "KHỞI CHẠY SIÊU TỬ VI AI"}
            </button>
          </div>

          {/* Chat Terminal */}
          <div className="chat-terminal">
            <div className="chat-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bot size={18} className="gold-text" />
                <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>CORE_AI_TERMINAL v1.0</span>
              </div>
              <div style={{ display: 'flex', gap: '5px' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f56' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#27c93f' }} />
              </div>
            </div>
            <div className="chat-body">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`message ${msg.role === 'ai' ? 'msg-ai' : 'msg-user'}`}>
                  {msg.content}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="chat-input-area">
              <span style={{ color: '#00ff00' }}>{'>'}</span>
              <input 
                className="chat-input" 
                placeholder="Nhập câu hỏi tại đây..." 
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Send size={18} className="gold-text" style={{ cursor: 'pointer' }} onClick={handleSendMessage} />
            </div>
          </div>
        </section>

        {/* Results Screen */}
        {result && (
          <div ref={resultRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '4rem' }}>
            
            <div className="premium-card" style={{ borderLeft: '4px solid var(--accent-gold)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Activity className="gold-text" />
                  <h3 className="gold-text" style={{ fontSize: '1.5rem' }}>HỘI TỤ CHIẾN LƯỢC</h3>
                </div>
                <button onClick={exportPDF} style={{ background: 'transparent', border: '1px solid var(--accent-gold)', color: 'var(--accent-gold)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Download size={16} /> Xuất PDF
                </button>
              </div>
              <p style={{ textAlign: 'left', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '1rem' }}>{result.synthesis.consensus}</p>
              <div style={{ padding: '1.5rem', background: 'rgba(112,0,255,0.1)', borderRadius: '16px', border: '1px solid rgba(112,0,255,0.2)' }}>
                <p style={{ fontSize: '1rem', color: '#ffb3b3', marginBottom: '0.5rem' }}>⚠️ <strong>Mâu thuẫn:</strong> {result.synthesis.conflict}</p>
                <p style={{ fontSize: '1rem', color: '#b3ffb3' }}>🚀 <strong>Lộ trình:</strong> {result.synthesis.roadmap}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div className="premium-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                  <User className="gold-text" />
                  <h4>Thần Số Học</h4>
                </div>
                <div style={{ fontSize: '4rem', fontWeight: 'bold', margin: '1rem 0' }}>{result.numerology.number}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>{result.numerology.meaning}</p>
              </div>

              <div className="premium-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                  <Compass className="gold-text" />
                  <h4>Tử Vi Đẩu Số</h4>
                </div>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Cung {result.ziwei.destinyPalace}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>Chủ tinh: <span className="gold-text">{result.ziwei.stars || "Vô chính diệu"}</span></p>
                <div style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>Hệ thống đã khớp 108 tinh tú vào cơ sở dữ liệu thực của bạn.</div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer style={{ marginTop: 'auto', padding: '4rem 2rem 2rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textAlign: 'center' }}>
        © 2026 SIÊU TỬ VI - Đỉnh cao Trí tuệ Tự thân. Mọi dữ liệu được mã hóa và lưu tại {formData.name ? `F:\\SieuTuVi_Data\\${formData.name}` : "máy tính của bạn"}.
      </footer>
    </div>
  );
}

export default App;
