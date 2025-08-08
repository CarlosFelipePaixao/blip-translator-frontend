'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [lang, setLang] = useState('en');
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (files.length === 0) return alert('Selecione ao menos um arquivo .json ou .zip');
    setLoading(true);

    const formData = new FormData();
    files.forEach((file) => formData.append('files', file));
    formData.append('target_lang', lang);

    try {
      const response = await axios.post('http://127.0.0.1:8000/traduzir/', formData, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `blip_traduzido_${lang}.zip`);
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Erro ao traduzir os arquivos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const validateFiles = (selected: FileList | null) => {
    if (!selected) return;
    const valid = Array.from(selected).filter(file => file.name.endsWith('.json') || file.name.endsWith('.zip'));
    if (valid.length !== selected.length) {
      alert('Somente arquivos .json ou .zip são permitidos');
    }
    setFiles(valid);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Tradutor de Fluxos Blip</h1>

      <input
        type="file"
        multiple
        accept="application/json,application/zip"
        onChange={(e) => validateFiles(e.target.files)}
      />

      <select value={lang} onChange={(e) => setLang(e.target.value)}>
        <option value="pt">Português</option>
        <option value="en">Inglês</option>
        <option value="es">Espanhol</option>
      </select>

      <button onClick={handleUpload} disabled={loading}>
        {loading ? 'Traduzindo...' : 'Traduzir Arquivos'}
      </button>
    </div>
  );
}
