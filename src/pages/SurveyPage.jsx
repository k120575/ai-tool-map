import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SurveyForm from '../components/SurveyForm';
import { submitSurvey } from '../lib/api';

export default function SurveyPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(data) {
    setLoading(true);
    setError('');

    try {
      const result = await submitSurvey(data);
      if (result.success || result.id) {
        localStorage.setItem('hasSubmitted', 'true');
        navigate('/result', {
          state: {
            ...data,
            submissionId: result.id,
          },
        });
      } else {
        setError(result.error || '送出失敗，請稍後再試');
      }
    } catch (err) {
      setError('網路錯誤，請稍後再試');
      console.error(err);
    }
    setLoading(false);
  }

  return (
    <div className="py-10 sm:py-14 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 animate-float-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-surface-900 mb-3">
            📝 填寫你的 AI 使用紀錄
          </h1>
          <p className="text-sm sm:text-base text-surface-600">
            只要 30 秒，看看你的 AI 段位和同類人都在用什麼
          </p>
        </div>

        {/* Form */}
        <div className="glass-card-strong p-6 sm:p-10 lg:p-12 animate-float-in-delay">
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 mb-8 text-sm">
              ⚠️ {error}
            </div>
          )}
          <SurveyForm onSubmit={handleSubmit} loading={loading} />
        </div>
      </div>
    </div>
  );
}
