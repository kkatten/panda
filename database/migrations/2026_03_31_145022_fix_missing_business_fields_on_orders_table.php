<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('orders', 'order_number')) {
            Schema::table('orders', function (Blueprint $table) {
                $table->string('order_number')->nullable();
            });
        }

        if (! Schema::hasColumn('orders', 'delivery_type')) {
            Schema::table('orders', function (Blueprint $table) {
                $table->string('delivery_type')->default('delivery');
            });
        }

        if (! Schema::hasColumn('orders', 'delivery_time')) {
            Schema::table('orders', function (Blueprint $table) {
                $table->dateTime('delivery_time')->nullable();
            });
        }

        if (! Schema::hasColumn('orders', 'payment_method')) {
            Schema::table('orders', function (Blueprint $table) {
                $table->string('payment_method')->nullable();
            });
        }

        if (! Schema::hasColumn('orders', 'paid_at')) {
            Schema::table('orders', function (Blueprint $table) {
                $table->dateTime('paid_at')->nullable();
            });
        }

        Schema::table('orders', function (Blueprint $table) {
            $table->unique('order_number');
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropUnique(['order_number']);
            $table->dropColumn([
                'order_number',
                'delivery_type',
                'delivery_time',
                'payment_method',
                'paid_at',
            ]);
        });
    }
};
