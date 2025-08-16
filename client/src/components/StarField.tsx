import { useEffect } from "react";

export default function StarField() {
  useEffect(() => {
    const createStars = () => {
      const background = document.getElementById('space-bg');
      if (!background) return;
      
      // Clear existing stars
      background.innerHTML = '';
      
      const numberOfStars = 300;
      
      for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 4 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        background.appendChild(star);
      }
    };

    createStars();
  }, []);

  return (
    <div 
      id="space-bg" 
      className="fixed inset-0 z-0 space-bg pointer-events-none"
    />
  );
}
