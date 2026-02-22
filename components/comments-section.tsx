'use client';

import { useState, useRef } from 'react';
import { MessageCircle, Send, User, Loader2 } from 'lucide-react';
import useSWR from 'swr';

interface Comment {
  id: string;
  nick: string;
  text: string;
  created_at: string;
}

const fetcher = (url: string) => fetch(url).then(res => res.json()).then(d => d.comments || []);

export function CommentsSection() {
  const { data: comments = [], mutate, isLoading } = useSWR<Comment[]>('/api/comments', fetcher);
  const [inputText, setInputText] = useState('');
  const [showNickDialog, setShowNickDialog] = useState(false);
  const [nick, setNick] = useState('');
  const [pendingComment, setPendingComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const nickInputRef = useRef<HTMLInputElement>(null);
  const commentInputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmitComment = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setPendingComment(trimmed);
    setShowNickDialog(true);
    setTimeout(() => nickInputRef.current?.focus(), 100);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment();
    }
  };

  const handleNickSubmit = async () => {
    const trimmedNick = nick.trim();
    if (!trimmedNick || submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nick: trimmedNick, text: pendingComment }),
      });
      const data = await res.json();
      if (data.comment) {
        mutate([data.comment, ...comments], false);
      }
    } catch {
      // silently fail
    } finally {
      setSubmitting(false);
    }

    setInputText('');
    setNick('');
    setPendingComment('');
    setShowNickDialog(false);
    setTimeout(() => commentInputRef.current?.focus(), 100);
  };

  const handleNickKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleNickSubmit();
    }
    if (e.key === 'Escape') {
      setShowNickDialog(false);
      setNick('');
      setPendingComment('');
    }
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-primary/20 text-primary',
      'bg-accent/20 text-accent',
      'bg-primary/15 text-primary',
      'bg-muted/30 text-foreground',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <section className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-0 pb-16 md:pb-20">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <MessageCircle className="w-5 h-5 text-primary" />
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
          Comentarios
        </h2>
        <div className="flex-1 h-px bg-border/30" />
        {comments.length > 0 && (
          <span className="text-xs font-mono text-muted-foreground/60">
            {comments.length}
          </span>
        )}
      </div>

      {/* Comment Input */}
      <div className="relative mb-10">
        <div className="relative group">
          <textarea
            ref={commentInputRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escreva um comentario..."
            rows={3}
            className="w-full resize-none rounded-lg border border-border/40 bg-card/40 px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground/40 font-body text-sm md:text-base leading-relaxed focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
          />
          <button
            onClick={handleSubmitComment}
            disabled={!inputText.trim()}
            className="absolute right-3 bottom-3 p-2 rounded-md text-muted-foreground/40 hover:text-primary hover:bg-primary/5 disabled:opacity-30 disabled:hover:text-muted-foreground/40 disabled:hover:bg-transparent transition-all"
            aria-label="Enviar comentario"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground/40 font-mono">
          Aperte Enter para enviar
        </p>
      </div>

      {/* Nick Dialog Overlay */}
      {showNickDialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={() => {
            setShowNickDialog(false);
            setNick('');
            setPendingComment('');
          }}
        >
          <div
            className="w-full max-w-sm mx-4 rounded-xl border border-border/40 bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-foreground">
                  Seu nick
                </h3>
                <p className="text-xs text-muted-foreground/60 font-body">
                  Como voce quer ser identificado?
                </p>
              </div>
            </div>

            <input
              ref={nickInputRef}
              type="text"
              value={nick}
              onChange={(e) => setNick(e.target.value)}
              onKeyDown={handleNickKeyDown}
              placeholder="Digite seu nick..."
              maxLength={30}
              className="w-full rounded-lg border border-border/40 bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/40 font-body text-sm focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
            />

            <div className="flex items-center justify-between mt-4">
              <button
                onClick={() => {
                  setShowNickDialog(false);
                  setNick('');
                  setPendingComment('');
                }}
                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground font-body transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleNickSubmit}
                disabled={!nick.trim()}
                className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-40 transition-all"
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-5 h-5 text-muted-foreground animate-spin" />
          </div>
        ) : comments.length === 0 ? null : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="group relative flex gap-3 p-4 rounded-lg border border-border/20 bg-card/20 hover:bg-card/40 hover:border-border/30 transition-all"
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${getAvatarColor(comment.nick)}`}
              >
                {getInitial(comment.nick)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">
                    {comment.nick}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground/40">
                    {formatTime(comment.created_at)}
                  </span>
                </div>
                <p className="text-sm md:text-base text-foreground/80 font-body leading-relaxed whitespace-pre-wrap break-words">
                  {comment.text}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
