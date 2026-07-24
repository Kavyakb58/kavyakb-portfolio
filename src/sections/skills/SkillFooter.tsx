import { CalendarDays, Star } from "lucide-react";

interface SkillFooterProps {
  experience: string;
  rating: number;
}

export default function SkillFooter({
  experience,
  rating,
}: SkillFooterProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="mt-8 border-t border-gray-200 pt-5">
      <div className="flex items-center justify-between">

        {/* Experience */}
        <div className="flex items-center gap-1">
          <CalendarDays className="h-4 w-4 text-indigo-600" />

          <div>
            <p className="text-xs text-gray-500">
              Experience
            </p>

            <p className="text-sm font-semibold text-gray-900">
              {experience}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="text-right">
          <p className="text-xs text-gray-500">
            Self Assessment
          </p>

          <div className="mt-1 flex justify-end gap-1">
            {Array.from({ length: fullStars }).map((_, index) => (
              <Star
                key={index}
                className="h-4 w-4 fill-yellow-400 text-yellow-400"
              />
            ))}

            {hasHalfStar && (
              <Star className="h-4 w-4 fill-yellow-200 text-yellow-400" />
            )}

            {Array.from({ length: emptyStars }).map((_, index) => (
              <Star
                key={index}
                className="h-4 w-4 text-gray-300"
              />
            ))}
          </div>

          <p className="mt-1 text-sm font-semibold text-gray-900">
            {rating.toFixed(1)} / 5
          </p>
        </div>

      </div>
    </div>
  );
}