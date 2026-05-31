import Badge from './Badge';

interface ToolCallTagsProps {
  tools: string[];
  emptyText?: string;
}

export default function ToolCallTags({ tools, emptyText = '未调用必要工具' }: ToolCallTagsProps) {
  if (!tools || tools.length === 0) {
    return (
      <span className="text-sm text-red-500 italic">{emptyText}</span>
    );
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {tools.map((tool, index) => (
        <Badge key={index} variant="info" size="sm">
          {tool}
        </Badge>
      ))}
    </div>
  );
}