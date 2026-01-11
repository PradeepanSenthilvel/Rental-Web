'use client'

import { useState } from 'react'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns'
import { X } from 'lucide-react'

interface PremiumCalendarProps {
  onDateSelect: (start: Date | null, end: Date | null) => void
  onClose: () => void
}

export default function PremiumCalendar({ onDateSelect, onClose }: PremiumCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedStart, setSelectedStart] = useState<Date | null>(null)
  const [selectedEnd, setSelectedEnd] = useState<Date | null>(null)
  const [dateFlexibility, setDateFlexibility] = useState<'exact' | 'week1' | 'week2'>('exact')

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  
  const daysInMonth = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const handleDateClick = (date: Date) => {
    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(date)
      setSelectedEnd(null)
    } else if (selectedStart && !selectedEnd) {
      if (date < selectedStart) {
        setSelectedEnd(selectedStart)
        setSelectedStart(date)
      } else {
        setSelectedEnd(date)
      }
    }
  }

  const isInRange = (date: Date) => {
    if (!selectedStart || !selectedEnd) return false
    return date >= selectedStart && date <= selectedEnd
  }

  const handleApply = () => {
    onDateSelect(selectedStart, selectedEnd)
  }

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1))
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1))

  return (
    <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-6 w-[900px] max-w-[95vw]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Where's life taking you?</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Date Flexibility Options */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => setDateFlexibility('exact')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            dateFlexibility === 'exact'
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Exact dates
        </button>
        <button
          onClick={() => setDateFlexibility('week1')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            dateFlexibility === 'week1'
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ± 1 week
        </button>
        <button
          onClick={() => setDateFlexibility('week2')}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            dateFlexibility === 'week2'
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          ± 2 weeks
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Three months view */}
        {[0, 1, 2].map((offset) => {
          const month = addMonths(currentMonth, offset)
          const monthStart = startOfMonth(month)
          const monthEnd = endOfMonth(month)
          const calendarStart = startOfWeek(monthStart)
          const calendarEnd = endOfWeek(monthEnd)
          const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

          return (
            <div key={offset} className="flex flex-col">
              <div className="text-center font-semibold text-gray-900 mb-3">
                {format(month, 'MMMM yyyy')}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
                {days.map((day) => {
                  const isCurrentMonth = isSameMonth(day, month)
                  const isSelectedStart = selectedStart && isSameDay(day, selectedStart)
                  const isSelectedEnd = selectedEnd && isSameDay(day, selectedEnd)
                  const inRange = isInRange(day) && !isSelectedStart && !isSelectedEnd
                  const isToday = isSameDay(day, new Date())

                  return (
                    <button
                      key={day.toString()}
                      onClick={() => isCurrentMonth && handleDateClick(day)}
                      disabled={!isCurrentMonth}
                      className={`
                        aspect-square rounded-lg text-sm font-medium transition-all
                        ${!isCurrentMonth ? 'text-gray-300 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'}
                        ${isSelectedStart || isSelectedEnd ? 'bg-primary-600 text-white shadow-md' : ''}
                        ${inRange ? 'bg-primary-100 text-primary-700' : ''}
                        ${isToday && !isSelectedStart && !isSelectedEnd ? 'ring-2 ring-primary-400' : ''}
                      `}
                    >
                      {format(day, 'd')}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          onClick={onClose}
          className="px-6 py-2 text-gray-700 hover:text-gray-900 font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleApply}
          disabled={!selectedStart || !selectedEnd}
          className="px-6 py-2 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Apply
        </button>
      </div>
    </div>
  )
}
