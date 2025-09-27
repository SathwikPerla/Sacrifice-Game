export class Player {
  public x: number;
  public y: number;
  public width: number = 40;
  public height: number = 60;
  public velocityX: number = 0;
  public velocityY: number = 0;
  public isGrounded: boolean = false;
  public health: number = 3;
  public maxHealth: number = 3;
  
  // Sacrifice abilities
  public speedBoostTimeLeft: number = 0;
  public jumpBoostTimeLeft: number = 0;
  public speedBoostMultiplier: number = 1.8;
  public jumpBoostMultiplier: number = 1.5;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  // Update ability timers
  update(deltaTime: number = 1/60) {
    if (this.speedBoostTimeLeft > 0) {
      this.speedBoostTimeLeft -= deltaTime;
      if (this.speedBoostTimeLeft <= 0) {
        this.speedBoostTimeLeft = 0;
      }
    }
    
    if (this.jumpBoostTimeLeft > 0) {
      this.jumpBoostTimeLeft -= deltaTime;
      if (this.jumpBoostTimeLeft <= 0) {
        this.jumpBoostTimeLeft = 0;
      }
    }
  }

  // Sacrifice health for speed boost
  sacrificeForSpeed(): boolean {
    if (this.health > 1 && this.speedBoostTimeLeft <= 0) {
      this.health--;
      this.speedBoostTimeLeft = 5; // 5 seconds
      return true;
    }
    return false;
  }

  // Sacrifice health for jump boost
  sacrificeForJump(): boolean {
    if (this.health > 1 && this.jumpBoostTimeLeft <= 0) {
      this.health--;
      this.jumpBoostTimeLeft = 5; // 5 seconds
      return true;
    }
    return false;
  }

  // Get current movement speed multiplier
  getSpeedMultiplier(): number {
    return this.speedBoostTimeLeft > 0 ? this.speedBoostMultiplier : 1;
  }

  // Get current jump force multiplier
  getJumpMultiplier(): number {
    return this.jumpBoostTimeLeft > 0 ? this.jumpBoostMultiplier : 1;
  }

  // Check if player is dead
  isDead(): boolean {
    return this.health <= 0;
  }

  // Restore health
  heal(amount: number = 1) {
    this.health = Math.min(this.health + amount, this.maxHealth);
  }

  render(ctx: CanvasRenderingContext2D) {
    // Visual effects for active abilities
    if (this.speedBoostTimeLeft > 0) {
      // Speed boost aura (red glow)
      ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
      ctx.fillRect(this.x - 5, this.y - 5, this.width + 10, this.height + 10);
    }
    
    if (this.jumpBoostTimeLeft > 0) {
      // Jump boost aura (yellow glow)
      ctx.fillStyle = 'rgba(255, 255, 0, 0.3)';
      ctx.fillRect(this.x - 3, this.y - 3, this.width + 6, this.height + 6);
    }

    // Player body (blue rectangle, dimmed if low health)
    const healthRatio = this.health / this.maxHealth;
    const baseAlpha = Math.max(0.4, healthRatio);
    ctx.fillStyle = this.health <= 1 ? `rgba(74, 144, 226, ${baseAlpha})` : '#4A90E2';
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Player outline (red if critical health)
    ctx.strokeStyle = this.health <= 1 ? '#FF0000' : '#2E5AA5';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
    
    // Simple face
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x + 10, this.y + 15, 8, 8); // Left eye
    ctx.fillRect(this.x + 22, this.y + 15, 8, 8); // Right eye
    
    ctx.fillStyle = 'black';
    ctx.fillRect(this.x + 12, this.y + 17, 4, 4); // Left pupil
    ctx.fillRect(this.x + 24, this.y + 17, 4, 4); // Right pupil
    
    // Smile (frown if low health)
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (this.health <= 1) {
      // Sad face
      ctx.arc(this.x + 20, this.y + 35, 8, Math.PI, 2 * Math.PI);
    } else {
      // Happy face
      ctx.arc(this.x + 20, this.y + 30, 8, 0, Math.PI);
    }
    ctx.stroke();

    // Health hearts above player
    for (let i = 0; i < this.maxHealth; i++) {
      const heartX = this.x + 5 + (i * 12);
      const heartY = this.y - 15;
      
      if (i < this.health) {
        // Full heart
        ctx.fillStyle = '#FF0000';
      } else {
        // Empty heart
        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
      }
      
      // Simple heart shape (two circles and a triangle)
      ctx.beginPath();
      ctx.arc(heartX + 3, heartY + 3, 3, 0, 2 * Math.PI);
      ctx.arc(heartX + 7, heartY + 3, 3, 0, 2 * Math.PI);
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(heartX, heartY + 5);
      ctx.lineTo(heartX + 5, heartY + 10);
      ctx.lineTo(heartX + 10, heartY + 5);
      ctx.fill();
    }
  }
}

export class Platform {
  public x: number;
  public y: number;
  public width: number;
  public height: number;

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  render(ctx: CanvasRenderingContext2D) {
    // Platform surface
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Platform border
    ctx.strokeStyle = '#654321';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
    
    // Add some texture lines
    ctx.strokeStyle = '#654321';
    ctx.lineWidth = 1;
    for (let i = 0; i < this.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(this.x + i, this.y);
      ctx.lineTo(this.x + i, this.y + this.height);
      ctx.stroke();
    }
  }
}

export class Obstacle {
  public x: number;
  public y: number;
  public width: number = 40;
  public height: number = 50;
  public type: string;
  public isMoving: boolean;
  private moveDirection: number = 1;
  private moveSpeed: number = 1;
  private originalX: number;
  private moveRange: number = 100;

  constructor(x: number, y: number, type: string, isMoving: boolean = false) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.isMoving = isMoving;
    this.originalX = x;
  }

  update() {
    if (this.isMoving) {
      this.x += this.moveDirection * this.moveSpeed;
      
      // Reverse direction if reached movement bounds
      if (this.x > this.originalX + this.moveRange || this.x < this.originalX - this.moveRange) {
        this.moveDirection *= -1;
      }
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    if (this.type === 'demon') {
      // Demon body (red)
      ctx.fillStyle = '#FF4444';
      ctx.fillRect(this.x, this.y, this.width, this.height);
      
      // Demon outline
      ctx.strokeStyle = '#AA0000';
      ctx.lineWidth = 2;
      ctx.strokeRect(this.x, this.y, this.width, this.height);
      
      // Demon horns
      ctx.fillStyle = '#AA0000';
      ctx.beginPath();
      ctx.moveTo(this.x + 8, this.y);
      ctx.lineTo(this.x + 12, this.y - 10);
      ctx.lineTo(this.x + 16, this.y);
      ctx.fill();
      
      ctx.beginPath();
      ctx.moveTo(this.x + 24, this.y);
      ctx.lineTo(this.x + 28, this.y - 10);
      ctx.lineTo(this.x + 32, this.y);
      ctx.fill();
      
      // Demon eyes (glowing)
      ctx.fillStyle = '#FFFF00';
      ctx.fillRect(this.x + 8, this.y + 12, 8, 8);
      ctx.fillRect(this.x + 24, this.y + 12, 8, 8);
      
      // Evil grin
      ctx.strokeStyle = 'black';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.x + 20, this.y + 30, 10, 0, Math.PI);
      ctx.stroke();
      
      // Teeth
      ctx.fillStyle = 'white';
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(this.x + 12 + (i * 4), this.y + 30, 2, 6);
      }
      
      // Moving indicator
      if (this.isMoving) {
        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.fillRect(this.x - 5, this.y - 5, this.width + 10, this.height + 10);
      }
    }
  }
}

export class HealthPowerUp {
  public x: number;
  public y: number;
  public width: number = 30;
  public height: number = 30;
  public collected: boolean = false;
  private animationTime: number = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  update(deltaTime: number = 1/60) {
    this.animationTime += deltaTime * 3; // Faster animation
  }

  render(ctx: CanvasRenderingContext2D) {
    if (this.collected) return;

    // Floating animation
    const float = Math.sin(this.animationTime) * 5;
    
    // Glow effect
    ctx.fillStyle = 'rgba(255, 100, 100, 0.5)';
    ctx.fillRect(this.x - 5, this.y - 5 + float, this.width + 10, this.height + 10);
    
    // Health cross (red cross on white background)
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x, this.y + float, this.width, this.height);
    
    ctx.strokeStyle = '#FF0000';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y + float, this.width, this.height);
    
    // Red cross
    ctx.fillStyle = '#FF0000';
    // Horizontal bar
    ctx.fillRect(this.x + 8, this.y + 12 + float, 14, 6);
    // Vertical bar
    ctx.fillRect(this.x + 12, this.y + 8 + float, 6, 14);
    
    // Sparkle effect
    ctx.fillStyle = '#FFD700';
    for (let i = 0; i < 4; i++) {
      const angle = this.animationTime + (i * Math.PI / 2);
      const sparkleX = this.x + 15 + Math.cos(angle) * 20;
      const sparkleY = this.y + 15 + Math.sin(angle) * 15 + float;
      
      ctx.save();
      ctx.translate(sparkleX, sparkleY);
      ctx.rotate(this.animationTime + i);
      ctx.fillRect(-1, -1, 2, 2);
      ctx.fillRect(-0.5, -4, 1, 8);
      ctx.fillRect(-4, -0.5, 8, 1);
      ctx.restore();
    }
  }
}

export class Princess {
  public x: number;
  public y: number;
  public width: number = 50;
  public height: number = 70;
  private animationTime: number = 0;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  render(ctx: CanvasRenderingContext2D) {
    this.animationTime += 0.1;
    
    // Princess dress (pink)
    ctx.fillStyle = '#FFB6C1';
    ctx.fillRect(this.x, this.y + 30, this.width, this.height - 30);
    
    // Princess body (skin tone)
    ctx.fillStyle = '#FDBCB4';
    ctx.fillRect(this.x + 15, this.y, 20, 35);
    
    // Princess dress outline
    ctx.strokeStyle = '#FF69B4';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y + 30, this.width, this.height - 30);
    
    // Crown
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(this.x + 10, this.y - 10, 30, 15);
    
    // Crown jewels
    ctx.fillStyle = '#FF0000';
    ctx.fillRect(this.x + 15, this.y - 7, 4, 4);
    ctx.fillRect(this.x + 23, this.y - 7, 4, 4);
    ctx.fillRect(this.x + 31, this.y - 7, 4, 4);
    
    // Hair
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(this.x + 12, this.y + 5, 26, 20);
    
    // Eyes
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x + 18, this.y + 12, 6, 6);
    ctx.fillRect(this.x + 26, this.y + 12, 6, 6);
    
    ctx.fillStyle = 'blue';
    ctx.fillRect(this.x + 20, this.y + 14, 2, 2);
    ctx.fillRect(this.x + 28, this.y + 14, 2, 2);
    
    // Smile
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(this.x + 25, this.y + 22, 5, 0, Math.PI);
    ctx.stroke();
    
    // Floating effect
    const float = Math.sin(this.animationTime) * 3;
    ctx.save();
    ctx.translate(0, float);
    
    // Sparkles around princess
    ctx.fillStyle = '#FFD700';
    for (let i = 0; i < 6; i++) {
      const angle = (this.animationTime + i) * 0.5;
      const sparkleX = this.x + 25 + Math.cos(angle) * 40;
      const sparkleY = this.y + 35 + Math.sin(angle) * 30;
      
      ctx.save();
      ctx.translate(sparkleX, sparkleY);
      ctx.rotate(this.animationTime + i);
      ctx.fillRect(-2, -2, 4, 4);
      ctx.fillRect(-1, -6, 2, 12);
      ctx.fillRect(-6, -1, 12, 2);
      ctx.restore();
    }
    
    ctx.restore();
  }
}
