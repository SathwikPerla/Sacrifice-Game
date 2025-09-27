import { Player, Platform, Obstacle, Princess, HealthPowerUp } from "./entities";

export interface GameCallbacks {
  onGameOver: () => void;
  onVictory: () => void;
  onJump: () => void;
}

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private player: Player;
  private platforms: Platform[];
  private obstacles: Obstacle[];
  private princess: Princess;
  private healthPowerUps: HealthPowerUp[];
  private camera: { x: number; y: number };
  private keys: Set<string>;
  private animationId: number | null;
  private callbacks: GameCallbacks;
  private gravity: number = 0.8;
  private levelWidth: number = 3000;

  constructor(canvas: HTMLCanvasElement, callbacks: GameCallbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.callbacks = callbacks;
    this.camera = { x: 0, y: 0 };
    this.keys = new Set();
    this.animationId = null;

    // Initialize entities
    this.player = new Player(100, canvas.height - 200);
    this.platforms = this.createPlatforms();
    this.obstacles = this.createObstacles();
    this.healthPowerUps = this.createHealthPowerUps();
    this.princess = new Princess(this.levelWidth - 100, canvas.height - 300);

    this.setupEventListeners();
  }

  private setupEventListeners() {
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      console.log("Key pressed:", e.code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  private createPlatforms(): Platform[] {
    const platforms: Platform[] = [];
    const groundHeight = 50;
    
    // Ground platforms
    for (let x = 0; x < this.levelWidth; x += 200) {
      platforms.push(new Platform(x, this.canvas.height - groundHeight, 200, groundHeight));
    }

    // Floating platforms for jumping
    platforms.push(new Platform(300, this.canvas.height - 150, 150, 20));
    platforms.push(new Platform(600, this.canvas.height - 200, 150, 20));
    platforms.push(new Platform(900, this.canvas.height - 120, 150, 20));
    platforms.push(new Platform(1200, this.canvas.height - 250, 150, 20));
    platforms.push(new Platform(1500, this.canvas.height - 180, 150, 20));
    platforms.push(new Platform(1800, this.canvas.height - 300, 150, 20));
    platforms.push(new Platform(2100, this.canvas.height - 150, 150, 20));
    platforms.push(new Platform(2400, this.canvas.height - 220, 150, 20));
    platforms.push(new Platform(2700, this.canvas.height - 180, 200, 20));

    return platforms;
  }

  private createObstacles(): Obstacle[] {
    const obstacles: Obstacle[] = [];
    
    // Create demons at strategic positions
    obstacles.push(new Obstacle(500, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(800, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(1100, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(1400, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(1700, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(2000, this.canvas.height - 100, 'demon'));
    obstacles.push(new Obstacle(2300, this.canvas.height - 100, 'demon'));

    // Add some moving demons
    obstacles.push(new Obstacle(1000, this.canvas.height - 200, 'demon', true));
    obstacles.push(new Obstacle(1600, this.canvas.height - 350, 'demon', true));
    obstacles.push(new Obstacle(2200, this.canvas.height - 270, 'demon', true));

    return obstacles;
  }

  private createHealthPowerUps(): HealthPowerUp[] {
    const powerUps: HealthPowerUp[] = [];
    
    // Place health power-ups strategically throughout the level
    // These should be positioned where players might need health after sacrificing
    powerUps.push(new HealthPowerUp(700, this.canvas.height - 120)); // After first demon
    powerUps.push(new HealthPowerUp(1300, this.canvas.height - 280)); // On high platform
    powerUps.push(new HealthPowerUp(1750, this.canvas.height - 130)); // Mid-level
    powerUps.push(new HealthPowerUp(2050, this.canvas.height - 120)); // Near end demons
    powerUps.push(new HealthPowerUp(2450, this.canvas.height - 250)); // High platform near end

    return powerUps;
  }

  private handleInput() {
    const baseMove = 5;
    const baseJump = -15;
    
    // Apply player ability multipliers
    const moveSpeed = baseMove * this.player.getSpeedMultiplier();
    const jumpForce = baseJump * this.player.getJumpMultiplier();

    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) {
      this.player.velocityX = -moveSpeed;
    } else if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) {
      this.player.velocityX = moveSpeed;
    } else {
      this.player.velocityX *= 0.8; // Friction
    }

    if ((this.keys.has('ArrowUp') || this.keys.has('Space')) && this.player.isGrounded) {
      this.player.velocityY = jumpForce;
      this.player.isGrounded = false;
      this.callbacks.onJump();
      console.log("Player jumped!");
    }

    // Sacrifice mechanics - Q for speed boost, E for jump boost
    if (this.keys.has('KeyQ') && this.player.sacrificeForSpeed()) {
      console.log("Player sacrificed health for speed boost!");
      this.keys.delete('KeyQ'); // Prevent holding key
    }

    if (this.keys.has('KeyE') && this.player.sacrificeForJump()) {
      console.log("Player sacrificed health for jump boost!");
      this.keys.delete('KeyE'); // Prevent holding key
    }
  }

  private updatePhysics() {
    // Update player abilities
    this.player.update();

    // Check if player died from lack of health
    if (this.player.isDead()) {
      console.log("Player died from lack of health!");
      this.callbacks.onGameOver();
      return;
    }

    // Apply gravity
    this.player.velocityY += this.gravity;

    // Update player position
    this.player.x += this.player.velocityX;
    this.player.y += this.player.velocityY;

    // Reset grounded state
    this.player.isGrounded = false;

    // Platform collision detection
    for (const platform of this.platforms) {
      if (this.player.x < platform.x + platform.width &&
          this.player.x + this.player.width > platform.x &&
          this.player.y < platform.y + platform.height &&
          this.player.y + this.player.height > platform.y) {
        
        // Landing on top of platform
        if (this.player.velocityY > 0 && this.player.y < platform.y) {
          this.player.y = platform.y - this.player.height;
          this.player.velocityY = 0;
          this.player.isGrounded = true;
        }
      }
    }

    // Update obstacles
    this.obstacles.forEach(obstacle => obstacle.update());

    // Update health power-ups
    this.healthPowerUps.forEach(powerUp => powerUp.update());

    // Check for falling off the world - damage health instead of instant death
    if (this.player.y > this.canvas.height + 100) {
      console.log("Player fell off the world! Losing 1 health.");
      this.player.health--;
      if (this.player.isDead()) {
        console.log("Player died from falling!");
        this.callbacks.onGameOver();
        return;
      } else {
        // Reset player position to last safe spot
        this.player.x = Math.max(100, this.player.x - 200);
        this.player.y = this.canvas.height - 200;
        this.player.velocityY = 0;
        this.player.velocityX = 0;
      }
    }

    // Check obstacle collisions - damage health instead of instant death
    for (const obstacle of this.obstacles) {
      if (this.player.x < obstacle.x + obstacle.width &&
          this.player.x + this.player.width > obstacle.x &&
          this.player.y < obstacle.y + obstacle.height &&
          this.player.y + this.player.height > obstacle.y) {
        console.log("Player hit obstacle! Losing 1 health.");
        this.player.health--;
        
        // Push player away from obstacle
        if (this.player.x < obstacle.x) {
          this.player.x = obstacle.x - this.player.width - 5;
        } else {
          this.player.x = obstacle.x + obstacle.width + 5;
        }
        this.player.velocityX = 0;
        
        if (this.player.isDead()) {
          console.log("Player died from obstacle damage!");
          this.callbacks.onGameOver();
          return;
        }
        break; // Only take damage from one obstacle per frame
      }
    }

    // Check health power-up collisions
    for (const powerUp of this.healthPowerUps) {
      if (!powerUp.collected &&
          this.player.x < powerUp.x + powerUp.width &&
          this.player.x + this.player.width > powerUp.x &&
          this.player.y < powerUp.y + powerUp.height &&
          this.player.y + this.player.height > powerUp.y) {
        console.log("Player collected health power-up!");
        powerUp.collected = true;
        this.player.heal();
        break;
      }
    }

    // Check victory condition
    if (this.player.x < this.princess.x + this.princess.width &&
        this.player.x + this.player.width > this.princess.x &&
        this.player.y < this.princess.y + this.princess.height &&
        this.player.y + this.player.height > this.princess.y) {
      console.log("Player reached the princess!");
      this.callbacks.onVictory();
    }
  }

  private updateCamera() {
    // Follow the player
    this.camera.x = this.player.x - this.canvas.width / 3;
    
    // Keep camera within bounds
    this.camera.x = Math.max(0, Math.min(this.camera.x, this.levelWidth - this.canvas.width));
    this.camera.y = 0;
  }

  private render() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Save context for camera transformation
    this.ctx.save();
    this.ctx.translate(-this.camera.x, -this.camera.y);

    // Render platforms
    this.platforms.forEach(platform => platform.render(this.ctx));

    // Render obstacles
    this.obstacles.forEach(obstacle => obstacle.render(this.ctx));

    // Render health power-ups
    this.healthPowerUps.forEach(powerUp => powerUp.render(this.ctx));

    // Render princess
    this.princess.render(this.ctx);

    // Render player
    this.player.render(this.ctx);

    // Restore context
    this.ctx.restore();

    // Render UI elements (not affected by camera)
    this.renderUI();
  }

  private renderUI() {
    // Progress bar
    const progress = this.player.x / this.levelWidth;
    const barWidth = this.canvas.width - 40;
    const barHeight = 10;
    const barX = 20;
    const barY = this.canvas.height - 30;

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    this.ctx.fillRect(barX - 2, barY - 2, barWidth + 4, barHeight + 4);
    
    this.ctx.fillStyle = '#333';
    this.ctx.fillRect(barX, barY, barWidth, barHeight);
    
    this.ctx.fillStyle = '#4CAF50';
    this.ctx.fillRect(barX, barY, barWidth * progress, barHeight);

    // Progress text
    this.ctx.fillStyle = 'white';
    this.ctx.font = '14px Inter, sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillText(`Progress: ${Math.round(progress * 100)}%`, this.canvas.width / 2, barY - 10);

    // Active abilities display
    this.ctx.textAlign = 'left';
    this.ctx.font = '16px Inter, sans-serif';
    const abilityX = this.canvas.width - 200;
    let abilityY = 100;

    if (this.player.speedBoostTimeLeft > 0) {
      this.ctx.fillStyle = 'rgba(255, 0, 0, 0.8)';
      this.ctx.fillRect(abilityX - 5, abilityY - 20, 190, 25);
      this.ctx.fillStyle = '#FFD700';
      this.ctx.fillText(`🔥 Speed Boost: ${this.player.speedBoostTimeLeft.toFixed(1)}s`, abilityX, abilityY);
      abilityY += 30;
    }

    if (this.player.jumpBoostTimeLeft > 0) {
      this.ctx.fillStyle = 'rgba(255, 255, 0, 0.8)';
      this.ctx.fillRect(abilityX - 5, abilityY - 20, 190, 25);
      this.ctx.fillStyle = '#FFD700';
      this.ctx.fillText(`⚡ Jump Boost: ${this.player.jumpBoostTimeLeft.toFixed(1)}s`, abilityX, abilityY);
      abilityY += 30;
    }

    // Health display (backup to player hearts)
    this.ctx.textAlign = 'right';
    this.ctx.fillStyle = 'white';
    this.ctx.font = '18px Inter, sans-serif';
    const healthText = `❤️ ${this.player.health}/${this.player.maxHealth}`;
    this.ctx.fillText(healthText, this.canvas.width - 20, 50);
  }

  private gameLoop = () => {
    this.handleInput();
    this.updatePhysics();
    this.updateCamera();
    this.render();
    
    this.animationId = requestAnimationFrame(this.gameLoop);
  }

  public start() {
    console.log("Starting game engine...");
    this.gameLoop();
  }

  public stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  public handleResize() {
    // Update any size-dependent calculations
    this.updateCamera();
  }
}
