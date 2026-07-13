const fs = require('fs');
const lines = fs.readFileSync('src/components/ChatBot.jsx', 'utf8').split('\n');
const fixed = lines.map(l => l.replace(/^\d+:\s*/, ''));
const append = `            <button
              onClick={sendMessage}
              disabled={!input.trim() || isLoading}
              className="bg-[#ff9933] text-white p-2.5 rounded-xl disabled:opacity-50 hover:bg-[#e68a2e] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
`;
fs.writeFileSync('src/components/ChatBot.jsx', fixed.join('\n') + (fixed[fixed.length-1].trim() === '' ? '' : '\n') + append);
console.log('Fixed and appended');
