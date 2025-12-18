import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductivitySection = ({ recommendations, completedTasks }) => {
  const [expandedTask, setExpandedTask] = useState(null);

  const handleTaskComplete = (taskId) => {
    console.log(`Task ${taskId} marked as complete`);
    // Update task status
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Study': 'BookOpen',
      'Assignment': 'FileText',
      'Project': 'Briefcase',
      'Research': 'Search',
      'Reading': 'Book',
      'Practice': 'Target'
    };
    return iconMap?.[category] || 'CheckSquare';
  };

  return (
    <div className="space-y-6">
      {/* AI Recommendations Header */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-accent/10 rounded-lg">
              <Icon name="Brain" size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-card-foreground">AI Recommendations</h3>
              <p className="text-sm text-muted-foreground">Personalized tasks based on your goals</p>
            </div>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw" iconSize={16}>
            Refresh
          </Button>
        </div>

        {/* Recommendations List */}
        <div className="space-y-3">
          {recommendations?.map((task, index) => (
            <div 
              key={task?.id}
              className="border border-border rounded-lg p-4 hover:border-primary/20 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className="p-2 bg-muted rounded-lg">
                    <Icon name={getCategoryIcon(task?.category)} size={16} className="text-muted-foreground" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-sm text-card-foreground">{task?.title}</h4>
                      <span className={`text-xs font-medium ${getPriorityColor(task?.priority)}`}>
                        {task?.priority}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {task?.description}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{task?.estimatedTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Target" size={12} />
                        <span>{task?.category}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="TrendingUp" size={12} />
                        <span>+{task?.points} pts</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedTask(expandedTask === task?.id ? null : task?.id)}
                    iconName={expandedTask === task?.id ? "ChevronUp" : "ChevronDown"}
                    iconSize={16}
                  />
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleTaskComplete(task?.id)}
                    iconName="Check"
                    iconSize={16}
                  >
                    Start
                  </Button>
                </div>
              </div>
              
              {/* Expanded Details */}
              {expandedTask === task?.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="space-y-3">
                    <div>
                      <h5 className="text-sm font-medium text-card-foreground mb-2">Why this task?</h5>
                      <p className="text-sm text-muted-foreground">{task?.reasoning}</p>
                    </div>
                    
                    <div>
                      <h5 className="text-sm font-medium text-card-foreground mb-2">Resources</h5>
                      <div className="flex flex-wrap gap-2">
                        {task?.resources?.map((resource, idx) => (
                          <span key={idx} className="text-xs bg-muted px-2 py-1 rounded">
                            {resource}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Productivity Stats */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Today's Progress</h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{completedTasks?.today}</div>
            <p className="text-xs text-muted-foreground">Tasks Completed</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{completedTasks?.points}</div>
            <p className="text-xs text-muted-foreground">Points Earned</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{completedTasks?.streak}</div>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">{completedTasks?.level}</div>
            <p className="text-xs text-muted-foreground">Current Level</p>
          </div>
        </div>
        
        {/* Progress to Next Level */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress to Level {completedTasks?.level + 1}</span>
            <span className="text-sm font-medium text-card-foreground">
              {completedTasks?.currentLevelPoints}/{completedTasks?.nextLevelPoints}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-secondary h-full rounded-full transition-all duration-500"
              style={{ 
                width: `${(completedTasks?.currentLevelPoints / completedTasks?.nextLevelPoints) * 100}%` 
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductivitySection;