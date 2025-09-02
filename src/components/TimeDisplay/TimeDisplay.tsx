import { useEffect, useState } from 'react';
import { format } from 'date-fns';

/**
 * TimeDisplay Component
 * 
 * A reusable component that displays the current time and date in Indian Standard Time (IST).
 * Updates every second to show the current time.
 * Features a pulsing indicator and supports dark/light mode theming.
 * 
 * @returns {JSX.Element} A card component showing the current time and date in IST
 */
const TimeDisplay = () => {
  // State to hold the current time
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  /**
   * Effect hook to update the current time every second
   * Sets up an interval to update the time and cleans up on component unmount
   */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup function to clear the interval when component unmounts
    return () => clearInterval(timer);
  }, []);

  // Convert current time to Indian Standard Time (IST)
  const indiaTime = new Date(currentTime.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  
  // Format time as 'h:mm:ss AM/PM' (e.g., '2:45:30 PM')
  const timeString = format(indiaTime, 'h:mm:ss a');
  
  // Format date as 'Day, Month Day, Year' (e.g., 'Monday, September 1, 2023')
  const dateString = format(indiaTime, 'EEEE, MMMM d, yyyy');

  return (
    <div className="bg-sky-50 dark:bg-gray-800 rounded-2xl shadow-sm border border-sky-100 dark:border-gray-700 p-4 sm:p-6 text-center">
      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 mb-2 sm:mb-3">
        {timeString}
      </div>
      <div className="text-base sm:text-lg md:text-xl text-gray-700 dark:text-gray-200 font-medium mb-1">
        {dateString}
      </div>
      <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
        Indian Standard Time (IST)
      </div>
    </div>
  );
};

export default TimeDisplay;
