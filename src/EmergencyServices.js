import React, { useState, useEffect } from 'react';
// import './EmergencyServices.css';
import policeLogo from './images/virtusa logo.png';
import { useNavigate } from 'react-router-dom';

const initialRows = [
  { date: '2024-06-01', time: '08:15', location: 'MG Road, Bengaluru', type: 'Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-02', time: '10:30', location: 'Anna Salai, Chennai', type: 'Medical Emergency', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-03', time: '12:45', location: 'Marine Drive, Mumbai', type: 'Fire Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-04', time: '14:20', location: 'Park Street, Kolkata', type: 'Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-05', time: '16:00', location: 'Sector 18, Noida', type: 'Medical Emergency', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-06', time: '18:10', location: 'Banjara Hills, Hyderabad', type: 'Fire Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-07', time: '09:30', location: 'Connaught Place, Delhi', type: 'Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-08', time: '11:50', location: 'Vyttila, Kochi', type: 'Medical Emergency', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-09', time: '13:25', location: 'Gariahat, Kolkata', type: 'Fire Accident', ambulance: false, fire: false, status: 'Pending' },
  { date: '2024-06-10', time: '15:40', location: 'Jayanagar, Bengaluru', type: 'Accident', ambulance: false, fire: false, status: 'Pending' },
];

const isLatLng = (str) => /^-?\d+\.\d+\s*,\s*-?\d+\.\d+$/.test(str);

const EmergencyServices = () => {
  const [rows, setRows] = useState(initialRows);
  const [addressMap, setAddressMap] = useState({}); // { idx: address }
  const navigate = useNavigate();

  useEffect(() => {
    // Read emergencies from localStorage
    let emergencies = [];
    try {
      emergencies = JSON.parse(localStorage.getItem('emergencies')) || [];
    } catch {
      emergencies = [];
    }
    emergencies = emergencies.map(e => ({
      ...e,
      ambulance: e.ambulance ?? false,
      fire: e.fire ?? false,
      status: e.status ?? 'Pending',
    }));
    emergencies = emergencies.reverse();
    setRows([...emergencies, ...initialRows]);
  }, []);

  useEffect(() => {
    // For each row with a lat,lng location, fetch the address if not already fetched
    rows.forEach((row, idx) => {
      if (isLatLng(row.location) && !addressMap[idx]) {
        const [lat, lon] = row.location.split(',').map(Number);
        setAddressMap(prev => ({ ...prev, [idx]: 'Fetching address...' }));
        fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`)
          .then(res => res.json())
          .then(data => {
            const address = data.display_name || row.location;
            setAddressMap(prev => ({ ...prev, [idx]: address }));
          })
          .catch(() => {
            setAddressMap(prev => ({ ...prev, [idx]: row.location }));
          });
      }
    });
    // eslint-disable-next-line
  }, [rows]);

  const handleCheckbox = (idx, field) => {
    setRows(rows => rows.map((row, i) => i === idx ? { ...row, [field]: !row[field] } : row));
  };

  const handleSend = (idx) => {
    setRows(rows => rows.map((row, i) => {
      if (i === idx) {
        // If this row is from localStorage (has sNo), update localStorage too
        if (row.sNo) {
          let emergencies = [];
          try {
            emergencies = JSON.parse(localStorage.getItem('emergencies')) || [];
          } catch {
            emergencies = [];
          }
          emergencies = emergencies.map(e =>
            e.sNo === row.sNo ? { ...e, status: 'Rescue Team Sent' } : e
          );
          localStorage.setItem('emergencies', JSON.stringify(emergencies));
        }
        return { ...row, status: 'Rescue Team Sent' };
      }
      return row;
    }));
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden relative bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] via-50% to-[#533483]">
      <nav className="w-full fixed top-0 left-0 z-[1000] bg-white/10 backdrop-blur-xl border-b border-white/10 shadow-lg flex items-center justify-between py-3 px-8 min-h-[70px]">
        <div className="flex items-center gap-6">
          <div className="flex items-center justify-center relative w-[70px] h-[70px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.3)_0%,transparent_70%)] animate-[glow_3s_ease-in-out_infinite_alternate]"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[50px] h-[50px] border-2 border-[#00d4ff] rounded-full animate-[pulse_2s_ease-in-out_infinite]"></div>
            </div>
            <img src={policeLogo} alt="Virtusa Logo" className="h-10 w-auto object-contain relative z-10 drop-shadow-[0_0_15px_rgba(0,212,255,0.6)] mx-auto" />
          </div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-[#00d4ff] to-[#ff6b6b] bg-clip-text text-transparent ml-2">Medical Rapid Force Team</span>
        </div>
        <div className="flex items-center">
          <button className="bg-gradient-to-r from-[#ff6b6b] to-[#ee5a24] text-white border-none px-6 py-2 rounded-full cursor-pointer transition-all font-bold text-base ml-6 shadow-lg hover:from-[#ff5252] hover:to-[#d63031] hover:-translate-y-0.5" onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <div className="max-w-[1100px] mx-auto mt-[110px] mb-10 p-6 bg-white/20 rounded-3xl shadow-2xl backdrop-blur-md">
        <h2 className="text-center text-3xl font-bold mb-8 text-white tracking-wide">Emergency Services</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white/70 rounded-2xl overflow-hidden shadow-lg">
            <thead>
              <tr>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Date</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Time</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Location</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Type of Incident</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Ambulance</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Fire Engine</th>
                <th className="bg-[#00d4ff]/20 text-[#0a2540] font-bold text-base py-4 px-6 tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} className="transition-colors hover:bg-[#00d4ff]/10">
                  <td className="py-4 px-6 text-center text-base whitespace-nowrap">{row.date}</td>
                  <td className="py-4 px-6 text-center text-base">{row.time}</td>
                  <td className="py-4 px-6 text-center text-base" style={{maxWidth: 220, whiteSpace: 'pre-line', wordBreak: 'break-word'}}>
                    {isLatLng(row.location)
                      ? (addressMap[idx] || 'Fetching address...')
                      : row.location}
                  </td>
                  <td className="py-4 px-6 text-center text-base">{row.type}</td>
                  <td className="py-4 px-6 text-center text-base">
                    <input
                      type="checkbox"
                      checked={row.ambulance}
                      onChange={() => handleCheckbox(idx, 'ambulance')}
                      className="w-5 h-5 accent-[#00d4ff] cursor-pointer"
                    />
                  </td>
                  <td className="py-4 px-6 text-center text-base">
                    <input
                      type="checkbox"
                      checked={row.fire}
                      onChange={() => handleCheckbox(idx, 'fire')}
                      className="w-5 h-5 accent-[#00d4ff] cursor-pointer"
                    />
                  </td>
                  <td className="py-4 px-6 text-center text-base">
                    {(row.status === 'Rescue Team Sent' || row.status === 'Sent') ? (
                      <span className="text-[#0f7a0f] font-bold bg-[#1bc47d]/20 py-2 px-8 pr-12 rounded-xl whitespace-nowrap">Sent</span>
                    ) : (
                      <button
                        className="bg-gradient-to-r from-[#800000] to-[#b22222] text-white border-none px-6 py-2 rounded-full font-bold cursor-pointer transition-all shadow-lg text-base hover:from-[#a80000] hover:to-[#800000] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                        onClick={() => handleSend(idx)}
                        disabled={!(row.ambulance || row.fire)}
                      >
                        Send
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmergencyServices; 