export class Player {
  public x: number;
  public y: number;
  public width: number = 40;
  public height: number = 60;
  public velocityX: number = 0;
  public velocityY: number = 0;
  public isGrounded: boolean = false;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  render(ctx: CanvasRenderingContext2D) {
    // Player body (blue rectangle)
    ctx.fillStyle = '#4A90E2';
    ctx.fillRect(this.x, this.y, this.width, this.height);
    
    // Player outline
    ctx.strokeStyle = '#2E5AA5';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.x, this.y, this.width, this.height);
    
    // Simple face
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x + 10, this.y + 15, 8, 8); // Left eye
    ctx.fillRect(this.x + 22, this.y + 15, 8, 8); // Right eye
    
    ctx.fillStyle = 'black';
    ctx.fillRect(this.x + 12, this.y + 17, 4, 4); // Left pupil
    ctx.fillRect(this.x + 24, this.y + 17, 4, 4); // Right pupil
    
    // Smile
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x + 20, this.y + 30, 8, 0, Math.PI);
    ctx.stroke();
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
