import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { Button } from './ui/button';

interface VerticalScrollCardsProps {
  items: any[];
  renderCard: (item: any, onClick?: () => void) => React.ReactNode;
  interval?: number;
  onCardClick?: (item: any) => void;
}

export function VerticalScrollCards({ 
  items, 
  renderCard, 
  interval = 4000,
  onCardClick
}: VerticalScrollCardsProps) {
  const [offsetRows, setOffsetRows] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // 确保有12个项目（4行 x 3列）
  const displayItems = items.length >= 12 ? items.slice(0, 12) : [...items, ...items, ...items, ...items].slice(0, 12);
  
  // 为了无缝循环，复制前两行（6个项目）到末尾
  // 这样我们有: 行0,1,2,3,0,1 (共18个项目，6行)
  const extendedItems = [...displayItems, ...displayItems.slice(0, 6)];
  
  // 行高 = 200px内容 + 10px间距 = 210px
  const rowHeight = 210;
  
  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setOffsetRows((prev) => {
        // 滚动4次后回到开始
        if (prev >= 3) {
          // 先滚动到第4个位置（这时显示的是重复的行0和行1）
          // 然后立即（无动画）跳回到第0个位置
          setTimeout(() => {
            setOffsetRows(0);
          }, 850); // 稍微晚于动画完成时间
          return 3;
        }
        return prev + 1;
      });
    }, interval);
    
    return () => clearInterval(timer);
  }, [interval, isPaused]);
  
  return (
    <div className="relative overflow-hidden bg-gray-50/50 rounded-lg" style={{ height: '420px' }}>
      {/* 播放/暂停按钮 */}
      <div className="absolute top-2 right-2 z-10">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsPaused(!isPaused)}
          className="h-8 w-8 p-0 rounded-full shadow-md hover:shadow-lg transition-shadow bg-white/90 backdrop-blur-sm"
        >
          {isPaused ? (
            <Play className="w-4 h-4 text-blue-600" />
          ) : (
            <Pause className="w-4 h-4 text-blue-600" />
          )}
        </Button>
      </div>
      
      <motion.div
        className="grid grid-cols-3 gap-4 p-2"
        animate={{
          y: -offsetRows * rowHeight
        }}
        transition={{
          duration: offsetRows === 0 ? 0 : 0.8,
          ease: "easeInOut"
        }}
      >
        {extendedItems.map((item, index) => {
          // 找到原始项目索引以避免重复的点击处理
          const originalIndex = index % 12;
          const originalItem = displayItems[originalIndex];
          
          return (
            <div 
              key={`card-${item.id}-${index}`} 
              className="h-[200px]"
            >
              {renderCard(item, onCardClick ? () => onCardClick(originalItem) : undefined)}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
